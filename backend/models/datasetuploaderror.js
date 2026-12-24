'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class DatasetUploadError extends Model {

        static associate(models) {
            DatasetUploadError.belongsTo(models.DatasetUpload, {
                foreignKey: "uploadId",
                as: "upload"
            });
        }
    }

    DatasetUploadError.init({

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        uploadId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        rowNumber: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        fieldName: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        rejectedValue: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        errorMessage: {
            type: DataTypes.TEXT,
            allowNull: false
        }

    }, {
        sequelize,
        modelName: "DatasetUploadError",
        tableName: "dataset_upload_errors",
        timestamps: true
    });

    return DatasetUploadError;
};