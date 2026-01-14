import axios from "axios";

async function getWeather(city) {
  try {
    const response = await axios.get(`/api/weather?city=${city}`);
    return response.data;
  } catch (error) {
    console.error("Frontend WeatherService error:", error);
    throw error;
  }
}

export default { getWeather };
