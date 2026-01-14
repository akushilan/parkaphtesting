import axios from "axios";

console.log("Weather API Key:", process.env.WEATHER_API_KEY);

export const fetchWeather = async (city) => {
  try {
    const response = await axios.get(
      "https://api.weatherapi.com/v1/forecast.json",
      {
        params: {
          key: process.env.WEATHER_API_KEY,
          q: city,
          days: 5,
          aqi: "no",
          alerts: "no",
        },
      }
    );
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Weather Service Error:", {
        status: error.response.status,
        headers: error.response.headers,
        data: error.response.data,
      });
    } else {
      console.error("Weather Service Error:", error.message);
    }
    throw error;
  }
};
