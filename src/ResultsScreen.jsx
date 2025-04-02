import React from 'react';
import { FlatList, Image, StyleSheet, Dimensions, View, Text } from 'react-native';

const ResultsScreen = ({ route }) => {
  const { originalImages, results } = route.params;
  const { width, height } = Dimensions.get('window');

  // Filter to only show images that have detections
  const detectedImages = originalImages.filter((_, index) => 
    results[index]?.detections?.length > 0
  );

  // Get corresponding results for detected images
  const detectedResults = results.filter(r => r.detections?.length > 0);

  return (
    <View style={{ flex: 1 }}>
      {detectedImages.length > 0 ? (
        <FlatList
          data={detectedImages}
          renderItem={({ item, index }) => (
            <View style={{ width, height }}>
              {/* Display the image in full screen */}
              <Image 
                source={{ uri: item.uri }} 
                style={styles.fullScreenImage}
                resizeMode="contain"
              />
              
              {/* Display detection info overlay */}
              <View style={styles.detectionInfo}>
                <Text style={styles.infoText}>
                  Detections: {detectedResults[index].detections.length}
                </Text>
                {detectedResults[index].detections.map((d, i) => (
                  <Text key={i} style={styles.infoText}>
                    {d.label} ({Math.round(d.confidence * 100)}%)
                  </Text>
                ))}
              </View>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          pagingEnabled
          horizontal={false}
          showsVerticalScrollIndicator={false}
          snapToInterval={height}
          decelerationRate="fast"
        />
      ) : (
        <View style={styles.noResults}>
          <Text style={styles.noResultsText}>No detected images to display</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenImage: {
    width: '100%',
    height: '100%',
  },
  detectionInfo: {
    position: 'absolute',
    bottom: 60,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 10,
  },
  infoText: {
    color: 'white',
    fontSize: 16,
    marginVertical: 2,
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 18,
    color: '#666',
  },
});

export default ResultsScreen;