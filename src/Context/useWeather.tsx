import {useEffect, useRef, useState } from "react";
import type { WeatherHook } from "../Types/weatherHook.types";
import type { WeatherData } from "../Types/WeatherData.types";
import axios from "axios";

const useWeather = (city: string): WeatherHook => {
  console.log('useWeather is rendered')
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const OPENWEATHER_API_KEY = import.meta.env.VITE_APP_WEATHER_API_KEY;

  
const prevCity = useRef<string | null>(null);
const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!city || city === prevCity.current) return;

    prevCity.current = city;
    setLoading(true);
    setError(null);

    // Cancel previous request if exists
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`,
          {
            params: {
              q: city,
              appid: import.meta.env.VITE_APP_WEATHER_API_KEY,
              units: "metric",
            },
            signal: controller.signal,
          }
        );
        setWeatherData(response.data);
      } catch (err: any) {
        if (axios.isCancel(err)) {
          console.log("Request canceled");
        } else {
          setError(err.message || "Failed to fetch weather data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

    // Clean-up on unmount
    return () => {
      controller.abort();
    };
  }, [city]);

  

  return { weatherData, loading, error };
};

export default useWeather;
