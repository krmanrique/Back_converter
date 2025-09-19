const { converterMoney  } = require('../converter/converterMoney.js');

function moneyController(req, res){
  const { value, from, to } = req.body;

  const result = converterMoney(value, from, to);

  res.json({
    valor: value,
    de: from,
    a: to, 
    resultado: result
  });
}

module.exports = { moneyController };