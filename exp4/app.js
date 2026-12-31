const key = 'f91ea28caf78135d2ec6f88730308cf1';
let chart;

// Async/await: get the weather of the city
async function getWeather() {
  const city = document.getElementById('city').value;
  const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + city + '&units=metric&appid=' + key;
  const response = await fetch(url);
  const data = await response.json();

  if (response.ok) {
    showReport(data);
    showGraph(data);
  } else {
    alert(data.message);
  }
}

// Show the details as text
function showReport(data) {
  document.getElementById('data').innerHTML =
    '<b>City:</b> ' + data.name + ', ' + data.sys.country +
    '<br><b>Weather:</b> ' + data.weather[0].description +
    '<br><b>Temperature:</b> ' + data.main.temp + ' °C' +
    '<br><b>Humidity:</b> ' + data.main.humidity + ' %' +
    '<br><b>Pressure:</b> ' + data.main.pressure + ' hPa';
}

// Show the temperatures as a graph
function showGraph(data) {
  if (chart) chart.destroy();
  chart = new Chart(document.getElementById('graph'), {
    type: 'bar',
    data: {
      labels: ['Temperature', 'Feels like', 'Minimum', 'Maximum'],
      datasets: [{
        label: 'Temperature (°C)',
        data: [data.main.temp, data.main.feels_like, data.main.temp_min, data.main.temp_max]
      }]
    }
  });
}