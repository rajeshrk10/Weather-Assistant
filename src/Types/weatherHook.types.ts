import type { WeatherData } from "./WeatherData.types";

export interface WeatherHook {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
};