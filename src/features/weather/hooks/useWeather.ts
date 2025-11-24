import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { weatherService } from '../../../api/weatherService';
import { WeatherData, DailyForecast } from '../types';

export const useWeather = () => {
  // Estados
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [city, setCity] = useState<string>('Localizando...');

  // Função auxiliar para processar os dados diários da API e transformar em lista
  const processForecast = (data: WeatherData) => {
    if (data.daily) {
      const daily = data.daily;
      const formattedForecast: DailyForecast[] = daily.time.map((time, index) => ({
        date: time,
        max: daily.temperature_2m_max[index],
        min: daily.temperature_2m_min[index],
        code: daily.weathercode[index],
      }));
      setForecast(formattedForecast);
    }
  };

  // Busca Clima via GPS (Padrão ao abrir o app)
  const fetchWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Pedir permissão
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Permissão de localização negada');
        setLoading(false);
        return;
      }

      // 2. Pegar coordenadas atuais
      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // 3. Descobrir nome da cidade (Geocoding reverso)
      let address = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (address[0]?.city) {
        setCity(address[0].city);
      } else if (address[0]?.subregion) {
         setCity(address[0].subregion);
      }

      // 4. Buscar dados na API
      const data = await weatherService.getWeatherByCoords(latitude, longitude);
      setWeather(data);
      processForecast(data);

    } catch (err) {
      setError('Erro ao buscar clima por GPS');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Busca Clima via Nome da Cidade (Para a Busca Manual)
  const fetchCity = async (lat: number, lon: number, cityName: string) => {
    setLoading(true);
    setCity(cityName); // Atualiza o nome da cidade manualmente
    setError(null);
    try {
      const data = await weatherService.getWeatherByCoords(lat, lon);
      setWeather(data);
      processForecast(data);
    } catch (err) {
      setError('Erro ao carregar cidade selecionada');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Roda a busca via GPS ao iniciar o hook
  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return { 
    weather, 
    forecast, 
    loading, 
    error, 
    city, 
    refetch: fetchWeather, // Reseta para o GPS atual
    fetchCity            // Busca uma cidade específica
  };
};