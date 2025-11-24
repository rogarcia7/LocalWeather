import React, { useState } from 'react';
import { Modal, View, Text, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
// Importando estilos separados
import { styles } from './SearchModal.styles';
// Importando tipos e serviço da feature
import { CityResult, weatherService } from '../../../api/weatherService';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectCity: (lat: number, lon: number, name: string) => void;
}

export const SearchModal = ({ visible, onClose, onSelectCity }: Props) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (query.length < 3) return;
    setLoading(true);
    try {
      const cities = await weatherService.searchCity(query);
      setResults(cities);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          

          <View style={styles.header}>
            <Text style={styles.title}>Buscar Cidade</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>
          </View>


          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Ex: Rio de Janeiro"
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch}
              autoFocus
            />
            <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
              <Text style={styles.searchBtnText}>🔍</Text>
            </TouchableOpacity>
          </View>


          {loading ? (
            <ActivityIndicator style={{ marginTop: 20 }} color="#3b82f6" />
          ) : (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => {
                    onSelectCity(item.latitude, item.longitude, item.name);
                    setResults([]); 
                    setQuery('');   
                    onClose();     
                  }}
                >
                  <Text style={styles.cityName}>{item.name}</Text>
                  <Text style={styles.country}>
                    {item.admin1 ? `${item.admin1}, ` : ''}{item.country}
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};