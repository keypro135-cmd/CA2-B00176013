import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';

const CATEGORIES = ['Concert', 'Protest', 'Crowd', 'Road closure', 'Danger'];

export default function App() {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(null);
  const [events, setEvents] = useState([]);

  function handleSave() {
    const cleanDescription = description.trim();

    if (category === null) {

      const newEvent = {
        id: Date.now().toString(),
        category: category,
        description: cleanDescription,
        latitude: 53.3498,
        longitude: -6.2603,
        createdAt: new Date().toISOString(),
      };
      Alert.alert(
        'Missing information',
        'Please select a category.'
      );
      return;
    }


    Alert.alert('Event saved', `Category: ${category}\nDescription: ${cleanDescription}`);
    setDescription('');
    setCategory(null);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Event</Text>

      <View style={styles.chips}>
        {CATEGORIES.map((item) => (
          <Pressable
            key={item}
            style={[styles.chip, category === item && styles.chipSelected]}
            onPress={() => setCategory(item)}
          >
            <Text style={category === item ? styles.chipTextSelected : styles.chipText}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="What is happening?"
        value={description}
        onChangeText={setDescription}
      />

      <Button title="Save" onPress={handleSave} />
      <StatusBar style="auto" />
    </View>
  );
}

















const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: 'bold' },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 16,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#999',
    margin: 4,
  },
  chipSelected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  chipText: { color: '#333' },
  chipTextSelected: { color: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    width: '100%',
    marginBottom: 16,
  },
});