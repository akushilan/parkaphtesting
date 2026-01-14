import express from "express";
import { fetchWeather } from "../services/weather.service.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    console.log("Weather API Key:", process.env.WEATHER_API_KEY);
    const city = req.query.city || "Makati";
    const data = await fetchWeather(city);
    res.json(data);
  } catch {
    console.error("Weather route error:", error.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

export default router;
