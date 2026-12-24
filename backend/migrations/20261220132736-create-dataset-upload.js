'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('dataset_uploads', {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            fileName: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            originalFileName: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            uploadStatus: {
                type: Sequelize.STRING(30),
                allowNull: false,
                defaultValue: 'pending'
            },

            totalRows: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: 0
            },

            successfulRows: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: 0
            },

            failedRows: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: 0
            },

            dataSource: {
                type: Sequelize.STRING(255),
                allowNull: true
            },

            collectionDate: {
                type: Sequelize.DATE,
                allowNull: true
            },

            methodology: {
                type: Sequelize.TEXT,
                allowNull: true
            },

            geographicLevel: {
                type: Sequelize.STRING(50),
                allowNull: true
            },

            confidenceLevel: {
                type: Sequelize.STRING(50),
                allowNull: true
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
        await queryInterface.dropTable('dataset_uploads');
    }
};