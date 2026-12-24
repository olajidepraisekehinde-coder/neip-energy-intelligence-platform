'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        // Add approximate coordinates to states
        await queryInterface.addColumn('states', 'latitude', {
            type: Sequelize.DECIMAL(10, 7),
            allowNull: true
        });

        await queryInterface.addColumn('states', 'longitude', {
            type: Sequelize.DECIMAL(10, 7),
            allowNull: true
        });

        // Preserve the original project ID from the workbook
        await queryInterface.addColumn('energy_projects', 'externalProjectId', {
            type: Sequelize.STRING(50),
            allowNull: true
        });

        // Track the upload that introduced each record
        await queryInterface.addColumn('energy_projects', 'datasetUploadId', {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'dataset_uploads',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL'
        });

        await queryInterface.addColumn('state_indicators', 'datasetUploadId', {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'dataset_uploads',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL'
        });

        // Prevent duplicate project IDs when provided
        await queryInterface.addIndex('energy_projects', ['externalProjectId'], {
            unique: true,
            name: 'unique_external_project_id'
        });
    },

    async down(queryInterface) {
        await queryInterface.removeIndex(
            'energy_projects',
            'unique_external_project_id'
        );

        await queryInterface.removeColumn('state_indicators', 'datasetUploadId');
        await queryInterface.removeColumn('energy_projects', 'datasetUploadId');
        await queryInterface.removeColumn('energy_projects', 'externalProjectId');
        await queryInterface.removeColumn('states', 'longitude');
        await queryInterface.removeColumn('states', 'latitude');
    }
};