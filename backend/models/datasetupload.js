'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class DatasetUpload extends Model {

        static associate(models) {
            DatasetUpload.hasMany(models.DatasetUploadError, {
                foreignKey: "uploadId",
                as: "errors"
            });

            DatasetUpload.hasMany(models.StateIndicator, {
                foreignKey: "datasetUploadId",
                as: "stateIndicators"
            });

            DatasetUpload.hasMany(models.EnergyProject, {
                foreignKey: "datasetUploadId",
                as: "projects"
            });
        }
    }

    DatasetUpload.init({

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        fileName: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        originalFileName: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        uploadStatus: {
            type: DataTypes.STRING(30),
            allowNull: false,
            defaultValue: "pending"
        },

        totalRows: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },

        successfulRows: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },

        failedRows: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },

        dataSource: {
            type: DataTypes.STRING(255),
            allowNull: true
        },

        collectionDate: {
            type: DataTypes.DATE,
            allowNull: true
        },

        methodology: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        geographicLevel: {
            type: DataTypes.STRING(50),
            allowNull: true
        },

        confidenceLevel: {
            type: DataTypes.STRING(50),
            allowNull: true
        }

    }, {
        sequelize,
        modelName: "DatasetUpload",
        tableName: "dataset_uploads",
        timestamps: true
    });

    return DatasetUpload;
};