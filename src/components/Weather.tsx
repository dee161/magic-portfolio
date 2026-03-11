import { useEffect, useState } from "react";

type WeatherData = {
  temperature: number;
  windspeed: number;
};

export const Weather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Ajmer coordinates
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=26.45&longitude=74.64&current_weather=true"
        );
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (error) {
        console.error("Weather fetch error:", error);
      }
    };

    fetchWeather();
  }, []);

  if (!weather) return <span>Loading...</span>;

  return (
    <span>
      🌡 {weather.temperature}°C | 💨 {weather.windspeed} km/h
    </span>
  );
};