const timeConverter = {
  seconds: 1,
  minutes: 60, 
  hours: 3600, 
  days: 86400, 
  weeks: 604800, 
  months: 2592000, 
  years: 31536000
};

function converterTime(value, from, to) {
  value = parseInt(value)

  const seconds = (Object.keys(timeConverter).includes(from)) ? value * timeConverter[from] : 0  //if else

  // console.log(Object.keys(timeConverter));
  // console.log(timeConverter[from]);

  return (Object.keys(timeConverter).includes(to)) ? seconds / timeConverter[to] : 0

}

console.log(converterTime(1, 'years', 'days'));

module.exports = {
  converterTime
}


//   let seconds; 

//   switch(from){ //Convertir unidad a seconds
//     case 'seconds': seconds = value; break
//     case 'minutes': seconds = value * 60; break
//     case 'hours': seconds = value * 3600; break
//     case 'days': seconds = value * 86400; break
//     case 'weeks': seconds = value * 604800; break
//     case 'months': seconds = value * 2592000; break
//     case 'years': seconds = value * 31536000; break
//     default: return 0;
    
//   }

//   //crear objeto y despues funtion

//   switch(to) { //seconds a unidad de destino
//     case 'seconds': return Math.round(seconds);
//     case 'minutes': return Math.round(seconds / 60);
//     case 'hours': return Math.round(seconds / 3600);
//     case 'days': return Math.round(seconds / 86400);
//     case 'weeks': return Math.round(seconds / 604800);
//     case 'months': return Math.round(seconds / 2592000);
//     case 'years': return Math.round(seconds / 31536000);
//     default: return 0;
//   }

// }

// console.log('Hola');

// console.log(converterTime(1, 'hours', 'minutes'))  

// function convertirPeso (value, from, to) { //convertir a gramos todo
//   let gramos;

//   switch(from) {
//     case 'gramos': gramos = value; break
//     case 'kilogramos': gramos = value * 1000; break
//     case 'libras': gramos = value * 453.592; break
//     case 'onzas': gramos = value * 28.3495; break
//     default: return 0;
//   }

//   switch(to) { //convertir a unidad destino
//     case 'gramos': return gramos;
//     case 'kilogramos': return gramos / 1000;
//     case 'libras': return gramos / 453.592;
//     case 'onzas': return gramos / 28.3495;
//     default: return 0;
//   }
// }

// function convertirTemperatura(value, from, to) {
//   let celsius;

//   switch(from) {
//     case 'celsius': celsius = value; break
//     case 'fahrenheit': celsius = (value - 32) * 5/9; break
//     case 'kelvin': celsius = value - 273.15; break
//     default: return 0;
//   }

//   switch(to) {
//     case 'celsius': celsius = value; break
//     case 'fahrenheit': celsius = (value - 32) * 5/9; break
//     case 'kelvin': celsius = value - 273.15; break
//     default: return 0;
//   }

// }