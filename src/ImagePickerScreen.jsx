import React from 'react';
import { Button, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

const ImagePickerScreen = ({ navigation }) => {
  const pickImages = async () => {
    try {

    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 10,
    });
    if (result.error) {
        console.log('ImagePicker Error: ', result.error);
    }
    else if (result.assets) {
      navigation.navigate('GalleryScreen', {
        images: result.assets.map(item => item.uri)
      });
    }
  } catch(error) {
    console.log('Error: ', error);
  }};

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Select Images" onPress={pickImages} />
    </View>
  );
};

export default ImagePickerScreen;