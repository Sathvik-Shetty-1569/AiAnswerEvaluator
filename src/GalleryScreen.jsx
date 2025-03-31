import React from 'react';
import { FlatList, Image, StyleSheet } from 'react-native';

const GalleryScreen = ({ route }) => {
  const { images } = route.params;

  return (
    <FlatList
      data={images}
      numColumns={3}
      renderItem={({ item }) => (   
<Image 
  source={{ uri: item }} 
  style={styles.image}
  onError={() => console.log('Failed to load image')}
/>      )}
      keyExtractor={(item) => item}
    />
  );
};



export default GalleryScreen;

const styles = StyleSheet.create({
    image: {
      width: 120,
      height: 120,
      margin: 5,
    },
  });