import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { DailyForecast } from '../types';
import { getWeatherInfo } from '../utils/weatherUtils';

interface Props {
  data: DailyForecast[];
}

export const ForecastList = ({ data }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Próximos 7 Dias</Text>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.date}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const info = getWeatherInfo(item.code);
          // Formatar data (ex: 24/11)
          const dateStr = new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
          
          return (
            <View style={styles.card}>
              <Text style={styles.date}>{dateStr}</Text>
              <Text style={styles.icon}>{info.icon}</Text>
              <View style={styles.temps}>
                <Text style={styles.max}>{Math.round(item.max)}°</Text>
                <Text style={styles.min}>{Math.round(item.min)}°</Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 30, width: '100%' },
  title: { fontSize: 18, fontWeight: '600', color: '#334155', marginBottom: 15, marginLeft: 20 },
  listContent: { paddingHorizontal: 20 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 10,
    minWidth: 80,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)'
  },
  date: { fontSize: 14, fontWeight: 'bold', color: '#475569', marginBottom: 5 },
  icon: { fontSize: 24, marginBottom: 5 },
  temps: { alignItems: 'center' },
  max: { fontSize: 16, fontWeight: 'bold', color: '#0f172a' },
  min: { fontSize: 14, color: '#64748b' },
});