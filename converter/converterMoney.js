const moneyConverter = {
  cop: 1,
  usd: 3890.40,
  eur: 4613.50
};

function converterMoney(value, from, to) {
  
  const cop = (Object.keys(moneyConverter).includes(from)) ? value * moneyConverter[from] : 0

  return (Object.keys(moneyConverter).includes(to)) ? cop / moneyConverter[to] : 0

}

console.log(converterMoney(1, 'eur', 'cop'));

module.exports = {
  converterMoney
}