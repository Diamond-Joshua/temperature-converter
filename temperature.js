const input = document.getElementById('mainTempInput');
const oldUnit = document.getElementById('temp1');
const newUnit = document.getElementById('temp2');
const convertButton = document.getElementById('convert__Btn');
const mainResult = document.getElementById('mainResult');
const celsiusResult = document.getElementById('celsius__result');
const fahrenheitResult = document.getElementById('fahrenheit__result');
const kelvinResult = document.getElementById('kelvin__result');
const refreshButton = document.getElementById('refresh__Btn');

convertButton.addEventListener('click', ()=>{
  if (oldUnit.value === newUnit.value) {
    alert('no changes made to unit');
  }
  else if (input.value.trim()==='') {
    
    input.style.border ='3px solid red';
    input.setAttribute('placeholder', 'No value yet');
  }
  // Kelvin to Celsius 
  else if (oldUnit.value==='kelvin' && newUnit.value==='Celsius') {
    let newTemperature= input.value - 273.15;
    celsiusResult.textContent = newTemperature.toFixed(2);
    let newCelsiusTemperature = input.value - 273.15;
    let newFahrenheit = newCelsiusTemperature * 9 / 5 + 32;
    mainResult.textContent = `${newTemperature.toFixed(2)}°C`
    fahrenheitResult.textContent = newFahrenheit.toFixed(2);
    kelvinResult.textContent=input.value;
    // alert(`${newTemperature}`)
  }
  // Kelvin to Fahrenheit 
  else if (oldUnit.value==='kelvin' && newUnit.value==='Fahrenheit') {
    let newCelsiusTemperature= input.value - 273.15;
    let newFahrenheit = newCelsiusTemperature*9/5+32;
    fahrenheitResult.textContent = newFahrenheit.toFixed(2);
    let newTemperature = input.value - 273.15;
    celsiusResult.textContent = newTemperature.toFixed(2);
    mainResult.textContent = `${newFahrenheit.toFixed(2)}°F`
    kelvinResult.textContent=input.value;
    // alert(`${newFahrenheit}`)
  }
  // Fahrenheit to Kelvin 
  else if (oldUnit.value==='Fahrenheit' && newUnit.value==='kelvin') {
    let newFahrenheitKelvin= (input.value-32)*5/9;
    let newKelvin= newFahrenheitKelvin+273.15;
    kelvinResult.textContent = newKelvin.toFixed(2);
    fahrenheitResult.textContent = input.value;
    let newFahrenheitCelsius= (input.value-32)*5/9;
    celsiusResult.textContent = newFahrenheitCelsius.toFixed(2);
    mainResult.textContent = `${newKelvin.toFixed(2)}K`
    //alert(`${newKelvin}`)
  }
  // Fahrenheit to Celsius 
  else if (oldUnit.value==='Fahrenheit' && newUnit.value==='Celsius') {
    let mainvalue = input.value
    let newCelsius= (input.value-32)*5/9;
    celsiusResult.textContent = newCelsius.toFixed(2);
    let newFahrenheitKelvin= (input.value-32)*5/9;
    let newKelvin= newFahrenheitKelvin+273.15;
    kelvinResult.textContent = newKelvin.toFixed(2);
    mainResult.textContent = `${newCelsius.toFixed(2)}°C`
    fahrenheitResult.textContent = `${mainvalue}`;
  }
  // Celsius to Fahrenheit 
  else if (oldUnit.value === 'Celsius' && newUnit.value === 'Fahrenheit') {
  let newCelsius = (input.value *9/5)  + 32 ;
  fahrenheitResult.textContent= newCelsius.toFixed(2) ;
  celsiusResult.textContent = input.value ;
  let newCelsiusValue = Number(input.value);
  let newCelsiusKelvin = newCelsiusValue + 273.15;
  kelvinResult.textContent = Number(newCelsiusKelvin).toFixed(2);
  mainResult.textContent = `${newCelsius.toFixed(2)}°F`
   
}
//Celsius to Kelvin 
else if (oldUnit.value === 'Celsius' && newUnit.value === 'kelvin') {
  let newCelsiusValue = Number(input.value);
  let newCelsiusKelvin = newCelsiusValue + 273.15;
  kelvinResult.textContent = newCelsiusKelvin.toFixed(2);
  let newCelsius = (input.value * 9 / 5) + 32;
  fahrenheitResult.textContent = newCelsius.toFixed(2);
  celsiusResult.textContent = input.value;
  mainResult.textContent = `${newCelsiusKelvin.toFixed(2)}K`
  // alert(`${newCelsius}`)
}
});
refreshButton.addEventListener('click', ()=>{
  location.reload();
});
