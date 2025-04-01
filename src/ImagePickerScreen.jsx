import React from 'react';
import { Button, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

const ImagePickerScreen = ({ navigation, route }) => {
  const existingImages = route.params?.existingImages || [];

  const pickImages = async (isAddingMore = false)  => {
    try {

    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 10,
    });
    if (result.error) {
        console.log('ImagePicker Error: ', result.error);
    }
    else if (result.assets) {
      const newImages = result.assets.map(item => item.uri);
      const allImages = [...existingImages, ...newImages];
      navigation.navigate('GalleryScreen', { images: allImages });


      if (isAddingMore) {
        // Combine with existing images when adding more
        navigation.navigate('GalleryScreen', {
          images: [...existingImages, ...newImages]
        });
      } else {
      navigation.navigate('GalleryScreen', {
        images: result.assets.map(item => item.uri)
      });
    }
  }
 } catch(error) {
    console.log('Error: ', error);
  }};

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Select Images"  onPress={() => pickImages(false)}  />
    </View>
  );
};

export default ImagePickerScreen;