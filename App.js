import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  function handleSave() {
  Alert.alert(
    'Saved (test)',
    `${category}: ${description}`
  );
}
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
<View style={styles.chips}>
  {CATEGORIES.map((item) => (
    <Pressable
      key={item}
      style={[
        styles.chip,
        category === item && styles.chipSelected,
      ]}
      onPress={() => setCategory(item)}
    >
      <Text
        style={
          category === item
            ? styles.chipTextSelected
            : styles.chipText
        }
      >
        {item}
      </Text>
    </Pressable>
  ))}
</View>
      <Text>Selected category: {category}</Text>

      <TextInput
        placeholder="What is happening?"
        value={description}
        onChangeText={setDescription}
      />
<Button title="Save" onPress={handleSave} />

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

chipSelected: {
  backgroundColor: '#2563eb',
  borderColor: '#2563eb',
},

chipText: {
  color: '#333',
},

chipTextSelected: {
  color: '#fff',
},
});

