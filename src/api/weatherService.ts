import axios from 'axios';
import { api } from '../api/axios';
import { WeatherData } from '../features/weather/types';

export interface CityResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; 
}

export const weatherService = {
  getWeatherByCoords: async (lat: number, lon: number) => {
    const response = await api.get<WeatherData>(
      `/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
    );
    return response.data;
  },

  searchCity: async (name: string) => {
    const response = await axios.get<{ results?: CityResult[] }>(
      `https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=5&language=pt&format=json`
    );
    return response.data.results || [];
  }
};