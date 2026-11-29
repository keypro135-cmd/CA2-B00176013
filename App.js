import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, Pressable } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(null);
  const CATEGORIES = [
    'Concert',
    'Protest',
    'Crowd',
    'Road closure',
    'Danger'
  ];



  return (
    <View style={styles.container}>

      <Text>Add Event</Text>

      <Pressable onPress={() => setCategory('Concert')}>
        <Text>Concert</Text>
      </Pressable>

      <TextInput
        placeholder="What is happening?"
        value={description}
        onChangeText={setDescription}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});