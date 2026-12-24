'use strict';

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class EnergyProject extends Model {

        static associate(models) {
            EnergyProject.belongsTo(models.State, {
                foreignKey: "stateId",
                as: "state"
            });

            EnergyProject.belongsTo(models.DatasetUpload, {
                foreignKey: "datasetUploadId",
                as: "datasetUpload"
            });
        }
    }

    EnergyProject.init({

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

        externalProjectId: {
            type: DataTypes.STRING(50),
            allowNull: true
        },

        projectName: {
            type: DataTypes.STRING(200),
            allowNull: false
        },

        projectType: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        status: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        capacityKw: {
            type: DataTypes.DECIMAL(12, 2),
            allowNull: true
        },

        beneficiaries: {
            type: DataTypes.BIGINT,
            allowNull: true
        },

        latitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        longitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        commissioningYear: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        dataStatus: {
            type: DataTypes.STRING(50),
            allowNull: false,
            defaultValue: "demo"
        }

    }, {
        sequelize,
        modelName: "EnergyProject",
        tableName: "energy_projects",
        timestamps: true
    });

    return EnergyProject;
};