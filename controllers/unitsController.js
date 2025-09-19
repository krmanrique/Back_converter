const { converterUnits } = require('../converter/converterUnits.js')

function unitsController(res, req) {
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