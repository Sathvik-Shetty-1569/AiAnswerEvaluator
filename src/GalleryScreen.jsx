import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Dimensions, View, TouchableOpacity, Text } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

const GalleryScreen = ({ route }) => {
  // Initialize state with the images from route.params
  const [images, setImages] = useState(route.params.images);
  const { width, height } = Dimensions.get('window');

  const handleAddMore = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 0, // 0 means no limit
      });

      if (result.assets) {
        const newImages = result.assets.map(asset => asset.uri);
        // Update the state with both old and new images
        setImages([...images, ...newImages]);
      }
    } catch (error) {
      console.log('Error adding more images:', error);
    }
  };

  const handleUpload = () => {
    console.log('Upload button pressed');
    // Upload functionality will be added here later
  };

  return (
    <View style={{ flex: 1 }}>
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
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleAddMore}>
          <Text style={styles.buttonText}>Add More Files</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.uploadButton]} onPress={handleUpload}>
          <Text style={styles.buttonText}>Upload</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenImage: {
    width: '100%',
    height: '100%',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    elevation: 3,
  },
  uploadButton: {
    backgroundColor: '#03dac6',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default GalleryScreen;