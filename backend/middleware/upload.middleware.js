const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDirectory = path.join(__dirname, "../uploads/datasets");

// Create the upload directory if it doesn't exist.
fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        cb(null, `${uniqueName}${path.extname(file.originalname).toLowerCase()}`);
    }

});

const fileFilter = (req, file, cb) => {

    const allowedExtensions = [".xlsx", ".xls"];
    const extension = path.extname(file.originalname).toLowerCase();

    if (allowedExtensions.includes(extension)) {
        cb(null, true);
    } else {
        const error = new Error("Only Excel files are allowed.");
        error.statusCode = 400;
        cb(error);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;