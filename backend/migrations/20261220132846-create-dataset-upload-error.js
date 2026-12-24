'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('dataset_upload_errors', {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            uploadId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'dataset_uploads',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            rowNumber: {
                type: Sequelize.INTEGER,
                allowNull: false
            },

            fieldName: {
                type: Sequelize.STRING(100),
                allowNull: true
            },

            rejectedValue: {
                type: Sequelize.TEXT,
                allowNull: true
            },

            errorMessage: {
                type: Sequelize.TEXT,
                allowNull: false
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
        await queryInterface.dropTable('dataset_upload_errors');
    }
};