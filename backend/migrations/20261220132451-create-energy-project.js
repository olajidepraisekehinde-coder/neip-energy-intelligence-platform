'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('energy_projects', {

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

            projectName: {
                type: Sequelize.STRING(200),
                allowNull: false
            },

            projectType: {
                type: Sequelize.STRING(100),
                allowNull: false
            },

            status: {
                type: Sequelize.STRING(50),
                allowNull: false
            },

            capacityKw: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: true
            },

            beneficiaries: {
                type: Sequelize.INTEGER,
                allowNull: true
            },

            latitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: true
            },

            longitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: true
            },

            commissioningYear: {
                type: Sequelize.INTEGER,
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
    },

    async down(queryInterface) {
        await queryInterface.dropTable('energy_projects');
    }
};