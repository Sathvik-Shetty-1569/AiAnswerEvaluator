import React, { useEffect, useState } from 'react';
import { View, ScrollView, Text, StyleSheet,Image, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { db } from '../firebaseConfig';
import { getDoc, doc } from 'firebase/firestore';

const SubmitAnswerScreen = ({ route, navigation }) => {
  const { modelId } = route.params;
  const { results } = route.params;
  const [studentName, setStudentName] = useState('');
  const [expandedItems, setExpandedItems] = useState({});
  const [loading, setLoading] = useState(false);
  const [modelData, setModelData] = useState(null);

  useEffect(() => {
    console.log('Fetching model data for modelId:', modelId); // First log
    const fetchData = async () => {
      try{
      console.log('Creating document reference...');
      const ModelRef = doc(db, 'models', modelId);
      console.log('Fetching document snapshot...');

      const ModelSnap = await getDoc(ModelRef);
      console.log('Snapshot received:', ModelSnap);

  
      if (ModelSnap.exists()) {
        const data = ModelSnap.data()
        console.log('Type of modelData:', Array.isArray(data) ? 'Array' : typeof data);
        console.log('Document data:', JSON.stringify(data, null, 2));
        console.log('Full ModelSnap:', ModelSnap);
        console.log('ModelSnap data:', data);
        console.log("AnswerSnap data:", results);
        setModelData(ModelSnap.data());
      } else {
        console.warn('No document found for modelId:', modelId);
      }
    } catch (error) {
      console.error('Error fetching model data:', error);
    }
    };
  
    fetchData();
  }, [modelId]);
  

  const toggleExpand = (resultIndex, pairIndex) => {
    setExpandedItems(prev => ({
      ...prev,
      [`${resultIndex}-${pairIndex}`]: !prev[`${resultIndex}-${pairIndex}`]
    }));
  };

  // Submit answers to Firestore
  const submitAnswers = async () => {
    if (!studentName.trim()) {
      Alert.alert('Error', 'Please enter student name');
      return;
    }
    if (!modelData) {
      Alert.alert('Error', 'Model data not loaded yet');
      return;
    }
    if (!results || !results[0]?.qa_dict) {
      Alert.alert('Error', 'Student answers are missing or invalid');
      return;
    }
    setLoading(true);
    try {
      // Create an array to store evaluation results
      const evaluationResults = [];
      const qaDict = results[0].qa_dict;

  
        // Compare each question in the student's answers with the model data
        Object.entries(qaDict).forEach(([questionKey, studentAnswer]) => {
          
          const modelQuestion = modelData.data.find(
            (item) => item.question.trim() === questionKey.trim()
          );
          
  
          if (modelQuestion) {
            // Perform comparison - this is a simple exact match comparison
            // You might want to implement more sophisticated text comparison
            const isCorrect = studentAnswer.trim() === modelQuestion.answer.trim();
            
            evaluationResults.push({
              question: questionKey,
              studentAnswer,
              correctAnswer: modelQuestion.answer,
              isCorrect,
              marks: isCorrect ? parseInt(modelQuestion.mark) : 0,
              totalMarks: parseInt(modelQuestion.mark)
            });
          } else {
            console.warn(`Question ${questionKey} not found in model data`);
          }
        });
  
      // Calculate total score
      const totalScore = evaluationResults.reduce(
        (sum, result) => sum + result.marks, 
        0
      );
      const totalPossible = evaluationResults.reduce(
        (sum, result) => sum + result.totalMarks, 
        0
      );
  
      console.log('Evaluation results:', evaluationResults);
      console.log(`Score: ${totalScore}/${totalPossible}`);
  
      // Show results to user
      Alert.alert(
        'Evaluation Complete',
        `You scored ${totalScore} out of ${totalPossible}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('SaveResultsScreen', { 
              evaluationResults,
              totalScore,
              totalPossible,
              studentName
            })
          }
        ]
      );
  
    } catch (error) {
      console.error('Error evaluating answers:', error);
      Alert.alert('Error', 'Failed to evaluate answers');
    } finally {
      setLoading(false);
    }
  
    
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Submit Answers</Text>

        {/* Student Name Input */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Student Name:</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter student name"
            value={studentName}
            onChangeText={setStudentName}
          />
        </View>

       {results.map((result, resultIndex) => (
       
               <View key={resultIndex} style={styles.resultBlock}>
                 
                
                 {result.cropped_pairs.map((base64Image, pairIndex) => (
                   <View key={pairIndex} style={styles.card}>
       
       
                     <TouchableOpacity
                       style={styles.cardHeader}
                       onPress={() => toggleExpand(resultIndex, pairIndex)}
                     >
                       <Text style={styles.cardTitle}>
                         Question {resultIndex + 1}-{pairIndex + 1}
                       </Text>
                       <Text style={styles.expandIcon}>
                         {expandedItems[`${resultIndex}-${pairIndex}`] ? '▲' : '▼'}
                       </Text>
                     </TouchableOpacity>
       
                     {expandedItems[`${resultIndex}-${pairIndex}`] && (
                       <View style={styles.cardContent}>
                         <Image
                           source={{ uri: base64Image }}
                           style={styles.image}
                           resizeMode="contain"
                         />
                       </View>
                     )}
                   </View>
                 ))}
               </View>
             ))}

       
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={submitAnswers}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Icon name="cloud-upload" size={20} color="#fff" />
              <Text style={styles.submitButtonText}>Evaluate Answers</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  container: {
    padding: 20,
    paddingBottom: 100
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  answerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#f9f9f9',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
    marginTop: 8,
  },
  addButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  cardContent: {
    padding: 15,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: 10,
  },
  resultBlock: {
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default SubmitAnswerScreen;