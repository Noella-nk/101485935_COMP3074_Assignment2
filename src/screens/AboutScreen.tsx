
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>About</Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Full Name</Text>
        <Text style={styles.value}>Noela Kabundi</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101485935</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>COMP3074</Text>

        <Text style={styles.label}>Assignment</Text>
        <Text style={styles.value}>Assignment 2 - Pay Calculator</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1d3557',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 10,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#666666',
    marginTop: 15,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1d3557',
    marginTop: 5,
  },
});

export default AboutScreen;
