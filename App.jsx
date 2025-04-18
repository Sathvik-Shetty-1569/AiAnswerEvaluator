import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ImagePickerScreen from './src/ImagePickerScreen.jsx';
import GalleryScreen from './src/GalleryScreen.jsx';
import ResultsScreen from './src/ResultsScreen.jsx';
import SaveResultsScreen from './src/SaveResultsScreen.jsx';
import SavedModelsScreen from './src/SavedModelScreen.jsx';


// Create a stack navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
      {/* Define the first screen of the stack navigator */}
      <Stack.Screen 
          name="ImagePicker" 
          component={ImagePickerScreen} 
          options={{ title: 'Select Images' }}
        />
        {/* Define the second screen of the stack navigator */}
        <Stack.Screen 
          name="GalleryScreen" 
          component={GalleryScreen} 
          options={{ title: 'Gallery' }}
        />
        {/* Define the third screen of the stack navigator */}
        <Stack.Screen 
        name="ResultsScreen"
         component={ResultsScreen}
         options={{title: 'Question and Answer Detection'}} />

        <Stack.Screen 
          name="SaveResultsScreen" 
          component={SaveResultsScreen} 
          options={{ title: 'Result Display' }}
        />
        <Stack.Screen 
          name="SavedModelScreen" 
          component={SavedModelsScreen} 
          options={{ title: 'Saved Models' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
