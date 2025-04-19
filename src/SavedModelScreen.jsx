import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';

const SavedModelScreen = () => {
  const [savedModels, setSavedModels] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchModelsFromFirestore = async () => {
      try {
        const snapshot = await firestore().collection('models').get();
        const models = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSavedModels(models);
      } catch (e) {
        console.error('Error fetching models:', e);
      }
    };

    fetchModelsFromFirestore();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ModelDetailsScreen', { modelData: item })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>Saved: {item.createdAt?.toDate().toLocaleString() ?? 'Unknown'}</Text>
      <Text style={styles.subtitle}>Total Pairs: {item.data.length}</Text>
    </TouchableOpacity>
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
export default SavedModelScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  empty: {
    marginTop: 40,
    fontSize: 16,
    textAlign: 'center',
    color: '#999',
  },
});