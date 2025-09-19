const unitConverter = {
  gramos: 1,
  kilos: 1000,
  libras: 453.59
};

function converterUnits(value, from, to) {

  const gramos = (Object.keys(unitConverter).includes(from)) ? value * unitConverter[from] : 0

  return (Object.keys(unitConverter).includes(to)) ? gramos / unitConverter[to] : 0

}

console.log(converterUnits(1, 'kilos', 'libras'));

module.exports = {
  converterUnits
}