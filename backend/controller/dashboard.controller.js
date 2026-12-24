const { State, StateIndicator, EnergyProject, sequelize } = require("../models")
const { Op } = require("sequelize");

class dashboardController {
    static async getSummary(req, res) {
        try {
            // Only consider the latest reporting year for each state.
            const latestIndicatorWhere = {
                dataStatus: 'demo',
                [Op.and]: sequelize.literal(`
                "StateIndicator"."reportingYear" = (
                    SELECT MAX(latest."reportingYear")
                    FROM "state_indicators" AS latest
                    WHERE latest."stateId" = "StateIndicator"."stateId"
                    AND latest."dataStatus" = 'demo'
                )
            `)
            };

            const totalStates = await State.count();

            const totalStateIndicator = await StateIndicator.count({
                where: latestIndicatorWhere
            });

            const calculate = await StateIndicator.findOne({
                attributes: [
                    [
                        sequelize.fn('AVG', sequelize.col('electricityAccessPct')),
                        'averageElectricityAccess'
                    ],
                    [
                        sequelize.fn('AVG', sequelize.col('gridReliabilityPct')),
                        'averageGridReliability'
                    ],
                    [
                        sequelize.fn('AVG', sequelize.col('cleanCookingPct')),
                        'averageCleanCooking'
                    ]
                ],
                where: latestIndicatorWhere,
                raw: true
            });

            const totalProjects = await EnergyProject.count({
                where: {
                    dataStatus: 'demo'
                }
            });

            return res.status(200).json({
                success: true,
                data: {
                    totalStates,
                    totalStateIndicator,
                    ...calculate,
                    totalProjects
                }
            });

        } catch (error) {
            console.error('Dashboard summary error:', error);

            return res.status(500).json({
                success: false,
                message: 'Unable to retrieve dashboard summaries.'
            });
        }
    }

    static async getStates(req, res) {
        try {
            const states = await State.findAll({
                attributes: ['id', 'stateName', 'stateCode', 'latitude', 'longitude'],
                include: [
                    {
                        model: StateIndicator,
                        as: 'indicators',
                        attributes: [
                            'reportingYear',
                            'electricityAccessPct',
                            'gridReliabilityPct',
                            'cleanCookingPct',
                            'miniGridSites',
                            'solarPublicFacilityProjects',
                            'averageTariff',
                            'population',
                            'dataStatus'
                        ],
                        where: {
                            dataStatus: 'demo'
                        },
                        separate: true,
                        limit: 1,
                        order: [['reportingYear', 'DESC']]
                    }
                ],
                order: [['stateName', 'ASC']]
            });

            return res.status(200).json({
                success: true,
                count: states.length,
                data: states
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: 'Failed to retrieve states.',
                error: error.message
            });
        }
    }

    static async getProjects(req, res) {
        try {
            const projectRecords = await EnergyProject.findAll({
                attributes: [
                    'id',
                    'projectName',
                    'projectType',
                    'status',
                    'capacityKw',
                    'beneficiaries',
                    'latitude',
                    'longitude',
                    'commissioningYear',
                    'dataStatus'
                ],
                include: [
                    {
                        model: State,
                        as: 'state',
                        attributes: ['id', 'stateName', 'stateCode']
                    }
                ],
                order: [
                    ['commissioningYear', 'DESC'],
                    ['projectName', 'ASC']
                ]
            });

            return res.status(200).json({
                success: true,
                count: projectRecords.length,
                data: projectRecords
            });

        } catch (error) {
            console.error('Get projects error:', error);

            return res.status(500).json({
                success: false,
                message: 'Failed to retrieve energy projects.',
                error: error.message
            });
        }
    }

    static async getMap(req, res) {
        // Map data logic
        const query = `
        SELECT
    s.id,
    s."stateName",
    s."stateCode",
    ST_AsGeoJSON(s.boundary) AS geometry,
    indicator."reportingYear",
    indicator."electricityAccessPct",
    indicator."gridReliabilityPct",
    indicator."cleanCookingPct"
FROM states AS s
LEFT JOIN LATERAL (
    SELECT
        si."reportingYear",
        si."electricityAccessPct",
        si."gridReliabilityPct",
        si."cleanCookingPct"
    FROM state_indicators AS si
    WHERE si."stateId" = s.id
      AND si."dataStatus" = 'demo'
    ORDER BY si."reportingYear" DESC
    LIMIT 1
) AS indicator ON true
ORDER BY s."stateName" ASC`

        try {
            const [rows] = await sequelize.query(query);

            const features = rows.map(row => ({
                type: "Feature",

                properties: {
                    id: row.id,
                    stateName: row.stateName,
                    stateCode: row.stateCode,
                    reportingYear: row.reportingYear,
                    electricityAccessPct: row.electricityAccessPct == null
                        ? null : Number(row.electricityAccessPct),
                    gridReliabilityPct: row.gridReliabilityPct == null
                        ? null : Number(row.gridReliabilityPct),
                    cleanCookingPct: row.cleanCookingPct == null
                        ? null : Number(row.cleanCookingPct)
                },

                geometry: row.geometry ? JSON.parse(row.geometry) : null
            }));
            
            return res.status(200).json({
                type: "FeatureCollection",
                success: true,
                count: features.length,
                features
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Failed to retrieve map data."
            });
        };
    }
}
module.exports = dashboardController