'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('state_indicators', {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            stateId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'states',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },

            reportingYear: {
                type: Sequelize.INTEGER,
                allowNull: false
            },

            electricityAccessPct: {
                type: Sequelize.DECIMAL(5, 2),
                allowNull: true
            },

            gridReliabilityPct: {
                type: Sequelize.DECIMAL(5, 2),
                allowNull: true
            },

            cleanCookingPct: {
                type: Sequelize.DECIMAL(5, 2),
                allowNull: true
            },

            miniGridSites: {
                type: Sequelize.INTEGER,
                allowNull: true
            },

            solarPublicFacilityProjects: {
                type: Sequelize.INTEGER,
                allowNull: true
            },

            averageTariff: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: true
            },

            population: {
                type: Sequelize.BIGINT,
                allowNull: true
            },

            dataSource: {
                type: Sequelize.STRING(255),
                allowNull: true
            },

            dataStatus: {
                type: Sequelize.STRING(50),
                allowNull: false,
                defaultValue: 'demo'
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });

        await queryInterface.addIndex('state_indicators', ['stateId', 'reportingYear'],
            {
                unique: true,
                name: 'unique_state_indicator_year'
            }
        );
    },

    async down(queryInterface) {
        await queryInterface.dropTable('state_indicators');
    }
};