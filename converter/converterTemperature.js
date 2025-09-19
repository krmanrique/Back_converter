function converterTemperature(value, from, to) {
  let celsius;

  switch(from) {
    case 'celsius': celsius = value; break
    case 'fahrenheit': celsius = (value - 32) * 5/9; break
    case 'kelvin': celsius = value - 273.15; break
    default: return 0;
  }

  switch(to) {
    case 'celsius': return celsius;
    case 'fahrenheit': return (celsius * 9/5) + 32;
    case 'kelvin': return celsius + 273.15;
    default: return 0;
  }

}

console.log(converterTemperature(1, 'celsius', 'fahrenheit'))

module.exports = {
  converterTemperature
}