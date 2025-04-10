import React from 'react';
import { Button, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

// Component to pick images from the user's library
const ImagePickerScreen = ({ navigation, route }) => {
  // Get existing images from the route params

  // Function to pick images from the user's library
  const pickImages = async ()  => {
    try {

      // Launch the image picker
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 10,
      includeBase64: true, // ✅ This makes sure base64 is included
    });
      // If there is an error, log it
    if (result.error) {
        console.log('ImagePicker Error: ', result.error);
    }
      // If images are selected, map the selected images to their URIs
    else if (result.assets) {
      //with the help of map it loops through the assets and take the only uri from it
      const newImages = result.assets.map(item => ({
        uri: item.uri,
        base64: item.base64,
        type: item.type || 'image/jpeg',
        name: item.fileName || `image_${Date.now()}`,
    }));
        // Navigate to the GalleryScreen with the combined images
      navigation.navigate('GalleryScreen', { images: newImages });

  }
 } catch(error) {
    // Log any errors
    console.log('Error: ', error);
  }};

  // Render the button to select images
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Select Images"  onPress={() => pickImages()}  />
    </View>
  );
};

export default ImagePickerScreen