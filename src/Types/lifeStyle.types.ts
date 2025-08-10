import type { WeatherData } from "./WeatherData.types";

// 👇 rename this to reflect input
export interface LifestyleInput {
  weatherData: WeatherData | null;
  indoors: boolean;
}

// ✅ add output type as well
export interface LifestyleOutput {
  food: string;
  music: string;
  dress: string;
}
