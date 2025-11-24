export const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: 'Céu Limpo', icon: '☀️' };
  if (code >= 1 && code <= 3) return { label: 'Parcialmente Nublado', icon: '⛅' };
  if (code >= 45 && code <= 48) return { label: 'Nevoeiro', icon: '🌫️' };
  if (code >= 51 && code <= 67) return { label: 'Chuva Leve', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { label: 'Neve', icon: '❄️' };
  if (code >= 80 && code <= 82) return { label: 'Pancadas de Chuva', icon: '🌦️' };
  if (code >= 95 && code <= 99) return { label: 'Tempestade', icon: '⛈️' };
  return { label: 'Clima Desconhecido', icon: '🌡️' };
};