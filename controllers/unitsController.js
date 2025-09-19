const { converterUnits } = require('../converter/converterUnits.js')

function unitsController(req, res) {
  const { value, from, to } = req.body;

  const result = converterUnits(value, from, to);

  res.json({
    valor: value,
    de: from,
    a: to,
    resultado: result
  });
}

module.exports = { unitsController };