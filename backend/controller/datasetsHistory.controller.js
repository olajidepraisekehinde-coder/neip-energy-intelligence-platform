const { DatasetUpload } = require("../models");

class DatasetHistoryController {

    static async getUploadHistory(req, res) {
        try {
            const uploads = await DatasetUpload.findAndCountAll({
                attributes: [
                    "id",
                    "originalFileName",
                    "uploadStatus",
                    "totalRows",
                    "successfulRows",
                    "failedRows",
                    "dataSource",
                    "collectionDate",
                    "methodology",
                    "geographicLevel",
                    "confidenceLevel",
                    "createdAt"
                ],

                order: [["createdAt", "DESC"]],
                limit: 20
            });

            return res.status(200).json({
                success: true,
                message: "Dataset upload history retrieved successfully.",
                totalUploads: uploads.count,
                data: uploads.rows
            });

        } catch (error) {
            console.error("Dataset History Error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve dataset upload history."
            });
        }
    }
}

module.exports = DatasetHistoryController;