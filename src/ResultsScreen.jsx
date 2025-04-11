import React from 'react';
import { View, ScrollView, Image, Text, StyleSheet } from 'react-native';

const ResultsScreen = ({ route }) => {
  const { results } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Detected Cropped Pairs</Text>
      {results.map((result, index) => (
        <View key={index} style={styles.resultBlock}>
          {result.cropped_pairs.map((base64Image, idx) => (
            <Image
              key={idx}
              source={{ uri: base64Image }}
              style={styles.image}
              resizeMode="contain"
            />
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  resultBlock: {
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 200,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
});

export default ResultsScreen;
