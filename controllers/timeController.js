const { converterTime  } = require('../converter/converterTime.js');

function timeController(req, res) {
  const { value, from, to } = req.body;

  const result = converterTime(value, from, to);

  res.json({
    valor: value,
    de: from,
    a: to,
    resultado: result
  });
}

module.exports = { timeController };