require('dotenv').config();
require("./config/database");

const multer = require("multer");
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const cors = require("cors");

app.use(cors());
const datasetUploadRoutes = require('./routes/datasetUpload.routes');
const dashboardRoutes = require('./routes/dashboard.routes')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/datasets', datasetUploadRoutes);
app.use('/api/dashboard', dashboardRoutes)


app.use((err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err instanceof multer.MulterError) {
        statusCode = 400;

        if (err.code === "LIMIT_FILE_SIZE") {
            message = "File size exceeds the 5MB limit.";
        } else {
            message = err.message;
        }
    }

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message
    });
});

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});

// npx sequelize-cli init  => create
// npx sequelize-cli model:generate --name User --attributes first_name:string,last_name:string,middle_name:string,email:string,password:string,gender:string  => create model file
// npx sequelize-cli migration:generate --name create-user => create migration file
// npx sequelize-cli db:migrate => run migration file
// npx sequelize-cli seed:generate --name demo-user => create seeder file
// npx sequelize-cli db:seed:all => run seeder file
// npm i @faker-js/faker => use to generate fake data