import { useState } from 'react';
import 'chart.js/auto';
import { Bar, Line } from 'react-chartjs-2';
import { getCurrent, getHistory } from './weatherService.js';

export default function App() {
  const [city, setCity] = useState('Hyderabad');
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);

  async function showWeather() {
    try {
      const data = await getCurrent(city);
      setCurrent(data.main);
      const list = await getHistory(data.coord.lat, data.coord.lon);
      setHistory(list.filter((hour, i) => i % 24 === 0)); // one reading per day
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div style={{ width: 600 }}>
      <h1>Weather Report</h1>
      <input value={city} onChange={(e) => setCity(e.target.value)} />
      <button onClick={showWeather}>Show</button>

      {current && <Bar data={{
        labels: ['Temperature', 'Feels like', 'Minimum', 'Maximum'],
        datasets: [{ label: 'Current weather (°C)', data: [current.temp, current.feels_like, current.temp_min, current.temp_max] }]
      }} />}

      {history.length > 0 && <Line data={{
        labels: history.map((h) => new Date(h.dt * 1000).toLocaleDateString()),
        datasets: [{ label: 'Last 7 days (°C)', data: history.map((h) => h.main.temp) }]
      }} />}
    </div>
  );
}
