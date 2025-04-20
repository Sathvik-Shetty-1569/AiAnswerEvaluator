import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const SubmitAnswerScreen = ({ route, navigation }) => {
  const { modelId } = route.params; // Get the model ID being evaluated
  const [answers, setAnswers] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [loading, setLoading] = useState(false);

  // Add a new answer field
  const addAnswerField = () => {
    setAnswers([...answers, { question: '', answer: '', mark: '' }]);
  };

  // Handle answer input changes
  const handleAnswerChange = (index, field, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index][field] = value;
    setAnswers(updatedAnswers);
  };

  // Submit answers to Firestore
  const submitAnswers = async () => {
    if (!studentName.trim()) {
      Alert.alert('Error', 'Please enter student name');
      return;
    }

    if (answers.some(a => !a.answer.trim())) {
      Alert.alert('Error', 'Please fill all answer fields');
      return;
    }

    setLoading(true);
    
    try {
      await addDoc(collection(db, 'evaluations'), {
        modelId,
        studentName,
        answers,
        createdAt: serverTimestamp(),
        status: 'pending'
      });
      
      Alert.alert('Success', 'Answers submitted successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Submission error:', error);
      Alert.alert('Error', 'Failed to submit answers');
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

        {/* Answer Fields */}
        {answers.map((item, index) => (
          <View key={index} style={styles.answerCard}>
            <Text style={styles.cardTitle}>Question {index + 1}</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Your Answer:</Text>
              <TextInput
                style={styles.textInput}
                multiline
                placeholder="Type your answer here"
                value={item.answer}
                onChangeText={(text) => handleAnswerChange(index, 'answer', text)}
              />
            </View>
          </View>
        ))}

        {/* Add Answer Button */}
        <TouchableOpacity 
          style={styles.addButton}
          onPress={addAnswerField}
        >
          <Icon name="add" size={24} color="#007AFF" />
          <Text style={styles.addButtonText}>Add Another Answer</Text>
        </TouchableOpacity>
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
              <Text style={styles.submitButtonText}>Submit Answers</Text>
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
});

export default SubmitAnswerScreen;