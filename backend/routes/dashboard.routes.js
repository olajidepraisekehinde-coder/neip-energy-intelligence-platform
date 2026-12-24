const express = require("express");
const router = express.Router();
const dashboardController = require("../controller/dashboard.controller");

router.get('/summary', dashboardController.getSummary);
router.get('/states', dashboardController.getStates);
router.get('/projects', dashboardController.getProjects)
router.get('/map', dashboardController.getMap)
module.exports = router;