import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ImagePickerScreen from './src/ImagePickerScreen.jsx';
import GalleryScreen from './src/GalleryScreen.jsx';
import ResultsScreen from './src/ResultsScreen.jsx';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
      <Stack.Screen 
          name="ImagePicker" 
          component={ImagePickerScreen} 
          options={{ title: 'Select Images' }}
        />
        <Stack.Screen 
          name="GalleryScreen" 
          component={GalleryScreen} 
          options={{ title: 'Gallery' }}
        />
        <Stack.Screen 
        name="ResultsScreen"
         component={ResultsScreen}
         options={{title: 'Question and Answer Detection'}} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}