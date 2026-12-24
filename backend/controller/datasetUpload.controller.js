'use strict';

const fs = require('fs/promises');

const datasetImportService = require('../services/datasetImport.service');

const { DatasetUpload, DatasetUploadError } = require('../models');

class DatasetUploadController {

    // Upload and import dataset
    async datasetUpload(req, res) {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded.'
            });
        }

        try {
            const { dataSource, collectionDate, methodology, geographicLevel, confidenceLevel } = req.body;

            const metadata = { dataSource, collectionDate, methodology, geographicLevel, confidenceLevel };

            const result = await datasetImportService.importDataset(file, metadata);

            return res.status(
                result.uploadStatus === 'failed' ? 422 : 200).json({
                    success: result.uploadStatus !== 'failed',
                    message: 'Dataset import completed.',
                    data: result
                });

        } catch (error) {
            console.error('Dataset upload error:', error);

            return res.status(500).json({
                success: false,
                message: error.message || 'Dataset import failed.'
            });

        } finally {
            await fs.unlink(file.path).catch(() => { });
        }
    }
    // Retrieve validation errors for a particular upload
    async getUploadErrors(req, res) {
        try {
            const { uploadId } = req.params;

            if (!Number.isInteger(Number(uploadId)) || Number(uploadId) <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid upload ID.'
                });
            }

            const upload = await DatasetUpload.findByPk(uploadId);

            if (!upload) {
                return res.status(404).json({
                    success: false,
                    message: 'Dataset upload not found.'
                });
            }

            const errors = await DatasetUploadError.findAll({
                where: {
                    uploadId: Number(uploadId)
                },
                attributes: [
                    'id',
                    'rowNumber',
                    'fieldName',
                    'rejectedValue',
                    'errorMessage',
                    'createdAt'
                ],
                order: [
                    ['rowNumber', 'ASC']
                ]
            });

            return res.status(200).json({
                success: true,
                uploadId: Number(uploadId),
                count: errors.length,
                data: errors
            });

        } catch (error) {
            console.error('Dataset error retrieval failed:', error);

            return res.status(500).json({
                success: false,
                message: 'Failed to retrieve dataset validation errors.'
            });
        }
    }
}

module.exports = new DatasetUploadController();