'use strict';

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class StateIndicator extends Model {

        static associate(models) {
            StateIndicator.belongsTo(models.State, {
                foreignKey: "stateId",
                as: "state"
            });

            StateIndicator.belongsTo(models.DatasetUpload, {
                foreignKey: "datasetUploadId",
                as: "datasetUpload"
            });
        }
    }

    StateIndicator.init({

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        stateId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        datasetUploadId: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        reportingYear: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        electricityAccessPct: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: true
        },

        gridReliabilityPct: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: true
        },

        cleanCookingPct: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: true
        },

        miniGridSites: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        solarPublicFacilityProjects: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        averageTariff: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },

        population: {
            type: DataTypes.BIGINT,
            allowNull: true
        },

        dataSource: {
            type: DataTypes.STRING(255),
            allowNull: true
        },

        dataStatus: {
            type: DataTypes.STRING(50),
            allowNull: false,
            defaultValue: "demo"
        }

    }, {
        sequelize,
        modelName: "StateIndicator",
        tableName: "state_indicators",
        timestamps: true,
        indexes: [
            {
                name: "unique_state_indicator_year",
                unique: true,
                fields: ["stateId", "reportingYear"]
            }
        ]
    });

    return StateIndicator;
};