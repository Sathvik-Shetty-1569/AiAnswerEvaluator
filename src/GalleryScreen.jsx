import React from 'react';
import { FlatList, Image, StyleSheet, Dimensions, View } from 'react-native';

const GalleryScreen = ({ route }) => {
  const { images } = route.params;
  const { width, height } = Dimensions.get('window');

  return (
    <FlatList
      data={images}
      renderItem={({ item }) => (
        <View style={{ width, height }}>
          <Image 
            source={{ uri: item }} 
            style={styles.fullScreenImage}
            resizeMode="contain"
          />
        </View>
      )}
      keyExtractor={(item, index) => index.toString()}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      snapToInterval={height}
      decelerationRate="fast"
    />
  );
};

const styles = StyleSheet.create({
  fullScreenImage: {
    width: '100%',
    height: '100%',
  },
});

export default GalleryScreen;