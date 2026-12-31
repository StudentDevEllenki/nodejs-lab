import axios from 'axios';

const KEY = 'YOUR_API_KEY';

// Weather now
export async function getCurrent(city) {
  const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${KEY}`);
  return res.data;
}

// Weather of the last 7 days, one reading per hour
export async function getHistory(lat, lon) {
  const end = Math.floor(Date.now() / 1000);
  const start = end - 7 * 24 * 60 * 60;
  const res = await axios.get(`/data/2.5/history/city?lat=${lat}&lon=${lon}&type=hour&start=${start}&end=${end}&units=metric&appid=${KEY}`);
  return res.data.list;
}
