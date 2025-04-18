import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const SaveResultsScreen = ({route}) => {
  const { finalData } = route.params;

  // Mock data - in a real app, you would get this from navigation params
  const mockResults = {
    totalQuestions: 10,
    correctAnswers: 7,
    obtainedMarks: 35,
    totalMarks: 50,
    percentage: 70,
    timestamp: new Date().toLocaleString(),
    questionDetails: [
      { id: 1, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 2, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 3, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 4, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 5, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 6, marksObtained: 5, totalMarks: 10, status: 'Partial' },
      { id: 7, marksObtained: 0, totalMarks: 5, status: 'Incorrect' },
      { id: 8, marksObtained: 5, totalMarks: 5, status: 'Correct' },
      { id: 9, marksObtained: 0, totalMarks: 5, status: 'Incorrect' },
      { id: 10, marksObtained: 0, totalMarks: 5, status: 'Incorrect' },
    ]
  };

  const handleDownload = () => {
    // Mock download functionality
    alert('Download functionality would save the evaluated images here');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Evaluation Results</Text>
      <Text style={styles.subHeader}>Saved on: {mockResults.timestamp}</Text>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Overall Performance</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{mockResults.correctAnswers}/{mockResults.totalQuestions}</Text>
            <Text style={styles.summaryLabel}>Correct Answers</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{mockResults.obtainedMarks}/{mockResults.totalMarks}</Text>
            <Text style={styles.summaryLabel}>Marks Obtained</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{mockResults.percentage}%</Text>
            <Text style={styles.summaryLabel}>Percentage</Text>
          </View>
        </View>
      </View>

      {/* Detailed Results Table */}
      <View style={styles.resultsTable}>
        <Text style={styles.tableHeader}>Question-wise Breakdown</Text>
        <View style={styles.tableRow}>
          <Text style={[styles.tableCell, styles.headerCell, { flex: 1 }]}>Q.No</Text>
          <Text style={[styles.tableCell, styles.headerCell, { flex: 2 }]}>Status</Text>
          <Text style={[styles.tableCell, styles.headerCell, { flex: 2 }]}>Marks</Text>
        </View>

        {mockResults.questionDetails.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <Text style={[styles.tableCell, { flex: 1 }]}>{item.id}</Text>
            <Text style={[
              styles.tableCell, 
              { flex: 2, color: item.status === 'Correct' ? '#4CAF50' : item.status === 'Partial' ? '#FFC107' : '#F44336' }
            ]}>
              {item.status}
            </Text>
            <Text style={[styles.tableCell, { flex: 2 }]}>{item.marksObtained}/{item.totalMarks}</Text>
          </View>
        ))}
      </View>

      {/* Download Section */}
      <View style={styles.downloadSection}>
        <Text style={styles.downloadText}>
          Tap the button below to download your evaluated answer sheets
        </Text>
        <TouchableOpacity style={styles.downloadButton} onPress={handleDownload}>
          <Text style={styles.downloadButtonText}>Download Evaluated Sheets</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#444',
    textAlign: 'center',
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  resultsTable: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tableHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#444',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
  },
  tableCell: {
    fontSize: 14,
    color: '#333',
  },
  headerCell: {
    fontWeight: 'bold',
    color: '#555',
  },
  downloadSection: {
    alignItems: 'center',
    marginTop: 10,
  },
  downloadText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  downloadButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    elevation: 3,
    minWidth: 200,
    alignItems: 'center'
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SaveResultsScreen;