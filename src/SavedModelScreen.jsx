import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SavedModelScreen = () => {
  const [savedModels, setSavedModels] = useState([]);

  useEffect(() => {
    const fetchSavedModels = async () => {
      try {
        const saved = await AsyncStorage.getItem('savedModels');
        const parsed = saved ? JSON.parse(saved) : [];
        setSavedModels(parsed);
      } catch (e) {
        console.error('Loading saved models failed', e);
      }
    };

    const unsubscribe = fetchSavedModels();
    return () => unsubscribe;
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>Saved: {item.timestamp}</Text>
      <Text style={styles.subtitle}>Total Pairs: {item.data.length}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saved Models</Text>
      <FlatList
        data={savedModels}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No saved models found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f4f4',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 50,
    fontSize: 16,
  },
});

export default SavedModelScreen;
