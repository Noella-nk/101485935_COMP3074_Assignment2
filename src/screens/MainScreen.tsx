
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState<{
    pay: number;
    overtimePay: number;
    totalPay: number;
    tax: number;
  } | null>(null);

  const calculatePay = () => {
    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === ''
    ) {
      Alert.alert('Missing information', 'Please enter all three values.');
      return;
    }

    const workedHours = Number(hours);
    const hourlyRate = Number(rate);
    const taxPercentage = Number(taxRate);

    if (
      !Number.isFinite(workedHours) ||
      !Number.isFinite(hourlyRate) ||
      !Number.isFinite(taxPercentage) ||
      workedHours < 0 ||
      hourlyRate < 0 ||
      taxPercentage < 0 ||
      taxPercentage > 100
    ) {
      Alert.alert(
        'Invalid input',
        'Enter valid numbers. Hours and rate must be non-negative, and tax must be between 0 and 100.',
      );
      return;
    }

    const regularHours = Math.min(workedHours, 40);
    const overtimeHours = Math.max(workedHours - 40, 0);

    const pay = regularHours * hourlyRate;
    const overtimePay = overtimeHours * hourlyRate * 1.5;
    const totalPay = pay + overtimePay;
    const tax = pay * (taxPercentage / 100);

    setResult({pay, overtimePay, totalPay, tax});
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Pay Calculator</Text>

      <Text style={styles.label}>Hours Worked</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hours worked"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      <Text style={styles.label}>Hourly Rate ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hourly rate"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      <Text style={styles.label}>Tax Rate (%)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter tax percentage"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <View style={styles.button}>
        <Button title="Calculate Pay" onPress={calculatePay} />
      </View>

      {result !== null && (
        <View style={styles.results}>
          <Text style={styles.resultHeading}>Pay Results</Text>
          <Text style={styles.resultText}>
            Regular Pay: ${result.pay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Overtime Pay: ${result.overtimePay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Total Pay: ${result.totalPay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Tax: ${result.tax.toFixed(2)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1d3557',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  button: {
    marginTop: 25,
  },
  results: {
    marginTop: 30,
    padding: 18,
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  resultHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1d3557',
  },
  resultText: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default MainScreen;
