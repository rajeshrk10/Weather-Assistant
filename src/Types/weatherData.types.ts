export interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    description: string;
    main: string;
  }[];
};