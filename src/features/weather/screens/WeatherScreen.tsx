import React, { useState } from 'react';
import { Text, View, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useWeather } from '../hooks/useWeather';
import { getWeatherInfo } from '../utils/weatherUtils';
import { ForecastList } from '../components/ForecastList';
import { SearchModal } from '../components/SearchModal';
import { styles } from './WeatherScreen.styles';

export const WeatherScreen = () => {

  const { weather, forecast, city, loading, error, refetch, fetchCity } = useWeather();
  

  const [searchVisible, setSearchVisible] = useState(false);


  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Calibrando sensores...</Text>
      </View>
    );
  }


  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.button} onPress={refetch}>
          <Text style={styles.buttonText}>Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }


  const weatherInfo = getWeatherInfo(weather?.current_weather.weathercode || 0);
  const isDay = weather?.current_weather.is_day === 1;


  const textColor = isDay ? styles.textDark : styles.textLight;
  const dimColor = isDay ? styles.textDimDark : styles.textDimLight;

  return (
    <SafeAreaView style={[styles.container, !isDay && styles.containerNight]}>
      <StatusBar style={isDay ? 'dark' : 'light'} />


      <View style={styles.topBar}>
        <TouchableOpacity style={styles.searchButton} onPress={() => setSearchVisible(true)}>
          <Text style={styles.searchText}>🔍 Mudar Cidade</Text>
        </TouchableOpacity>
      </View>
      

      <View style={styles.content}>
        <Text style={[styles.cityText, textColor]}>📍 {city}</Text>
        
        <Text style={styles.weatherIcon}>{weatherInfo.icon}</Text>
        
        <Text style={[styles.tempText, textColor]}>
          {Math.round(weather?.current_weather.temperature || 0)}°
        </Text>
        
        <Text style={[styles.descText, dimColor]}>{weatherInfo.label}</Text>


        <View style={[styles.statsContainer, !isDay && styles.statsContainerNight]}>
          <View style={styles.statItem}>
            <Text style={[styles.statLabel, dimColor]}>Vento 💨</Text>
            <Text style={[styles.statValue, textColor]}>
              {weather?.current_weather.windspeed} km/h
            </Text>
          </View>
        </View>


        <TouchableOpacity 
          style={[styles.refreshButton, !isDay && styles.refreshButtonNight]} 
          onPress={refetch}
        >
          <Text style={[styles.refreshText, textColor]}>🔄 Localização Atual</Text>
        </TouchableOpacity>
      </View>


      <ForecastList data={forecast} />


      <SearchModal 
        visible={searchVisible}
        onClose={() => setSearchVisible(false)}
        onSelectCity={(lat, lon, name) => fetchCity(lat, lon, name)}
      />
      
    </SafeAreaView>
  );
};