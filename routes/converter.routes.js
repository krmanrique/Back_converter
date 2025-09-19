const express = require('express');
const router = express.Router();
const moneyController = require('../controllers/moneyController');
const temperatureController = require('../controllers/temperatureController');
const timeController = require('../controllers/timeController');
const unitsController = require('../controllers/unitsController');

router
  .post('/money', moneyController.moneyController)
  .post('/temperature', temperatureController.temperatureController)
  .post('/time', timeController.timeController)
  .post('/units', unitsController.unitsController)

module.exports = router;