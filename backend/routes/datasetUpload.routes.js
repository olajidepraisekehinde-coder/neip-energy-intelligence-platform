// This route will connect three components:
// 1. Admin authentication middleware – ensures only authorised administrators can upload datasets.
// 2. Multer middleware – receives and validates the Excel file.
// 3. Dataset upload controller – passes the file to your import service.

const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload.middleware');
const datasetUploadController = require('../controller/datasetUpload.controller');
const DatasetHistoryController = require("../controller/datasetsHistory.controller");

router.post('/upload', upload.single('file'), datasetUploadController.datasetUpload);
router.get("/history", DatasetHistoryController.getUploadHistory);
router.get('/:uploadId/errors', datasetUploadController.getUploadErrors);
module.exports = router;