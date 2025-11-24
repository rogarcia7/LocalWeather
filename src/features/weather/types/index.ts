export interface WeatherData {
  current_weather: {
    temperature: number;
    weathercode: number;
    windspeed: number;
    is_day: number;
    time: string;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
  };
  latitude: number;
  longitude: number;
}

export interface DailyForecast {
  date: string;
  max: number;
  min: number;
  code: number;
}