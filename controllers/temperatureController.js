const { converterTemperature  } = require('../converter/converterTemperature.js');

function temperatureController(req, res){
  const { value, from, to } = req.body;

  const result = converterTemperature(value, from, to)

  res.json({
    valorOriginal: value,
    de: from,
    a: to, 
    resultado: result
  });
}

module.exports = { temperatureController };