import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Dimensions, View, TouchableOpacity, Text, ActivityIndicator, Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const GalleryScreen = ({ route, navigation }) => {
  // Initialize with proper image objects containing both uri and base64
  const [images, setImages] = useState(() => {
    // Convert existing URIs to proper image objects if needed
    const initialImages = route.params?.images || [];
    return initialImages.map(img => typeof img === 'string' ? { uri: img } : img);
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const { width, height } = Dimensions.get('window');

  const handleAddMore = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 0, // 0 means no limit
        includeBase64: true,
      });

      if (result.assets) {
        const newImages = result.assets.map(asset => {
          console.log('Asset received:', {
          uri: asset.uri,
          hasBase64: !!asset.base64,
          type: asset.type
        });

        return {
          uri: asset.uri,
          base64: asset.base64, // This must exist
          type: asset.type || 'image/jpeg',
          name: asset.fileName || `image_${Date.now()}`,
        };
      });
      setImages([...images, ...newImages]);
      }
    } catch (error) {
      console.log('Error adding more images:', error);
      Alert.alert('Error', 'Failed to add images');
    }
  };

  const handleUpload = async () => {
    console.log('Current images:', images.map(img => ({
      uri: img.uri,
      hasBase64: !!img.base64,
      base64Length: img.base64?.length,
      type: img.type
    })));

    if (!images || images.length === 0) {
      Alert.alert('Error', 'Please select images first');
      return;
    }

    setIsLoading(true);
    try {
      // Filter out images without base64 data (like existing ones from navigation)
      const uploadableImages = images.map(img => {
        if (!img.base64) {
          console.warn('Image missing base64:', img.uri);
          return null;
        }

        let base64Data = img.base64;
        if (base64Data.includes(',')) {
          base64Data = base64Data.split(',')[1];
        }
  
        // Add padding if needed (length must be multiple of 4)
        const padLength = (4 - (base64Data.length % 4)) % 4;
        base64Data += '='.repeat(padLength);
  
        return {
          uri: img.uri,
          base64: base64Data,
          type: img.type || 'image/jpeg'
        };
      }).filter(Boolean); // Remove null values
      
      if (uploadableImages.length === 0) {
        throw new Error('No images with valid base64 data');
      }
  
      console.log('Uploading:', uploadableImages.length, 'images');
    

      const response = await axios.post('http://192.168.2.208:5000/upload', {
        images: uploadableImages.map(img => `data:${img.type};base64,${img.base64}`) }, {
          timeout: 30000 // 30 second timeout
        });

      navigation.navigate('ResultsScreen', {
        originalImages: images,
        results: response.data.results
      });
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert('Upload Failed', error.message || 'Failed to upload images');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={images}
        renderItem={({ item }) => (
          <View style={{ width, height }}>
            <Image 
              source={{ uri: item.uri }} 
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
        <TouchableOpacity 
          style={styles.button} 
          onPress={handleAddMore}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Add More Files</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.uploadButton]} 
          onPress={handleUpload}
          disabled={isLoading || images.length === 0}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Upload</Text>
          )}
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
    minWidth: 120,
    alignItems: 'center',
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