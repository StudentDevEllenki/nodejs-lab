const KEY = 'YOUR_API_KEY';
let chart;

// Arrow function: makes the web address
const getUrl = (city) => `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${KEY}`;

// Promise: fetch returns a promise, and then() runs when it is ready
const getWeather = (city) => fetch(getUrl(city)).then((res) => res.json());

// Async/await: waits for the weather, then calls the callback
async function loadWeather(callback) {
  const city = document.getElementById('city').value;
  const data = await getWeather(city);
  if (data.list) callback(data.list.slice(0, 8));
  else alert(data.message);
}

// Callback: draws the graph for the next 24 hours
function drawGraph(list) {
  if (chart) chart.destroy();
  chart = new Chart(document.getElementById('graph'), {
    type: 'line',
    data: {
      labels: list.map((x) => new Date(x.dt * 1000).toLocaleTimeString()),
      datasets: [{ label: 'Temperature (°C)', data: list.map((x) => x.main.temp) }]
    }
  });
}
