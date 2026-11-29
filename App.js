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
<View style={styles.chips}>


      {CATEGORIES.map((item) => (
        <Pressable

          key={item}
          onPress={() => setCategory(item)}
          style={{
            padding: 10,
            margin: 4,
            borderWidth: 1,
            borderColor: category === item ? 'blue' : 'gray',
            borderRadius: 10,
          }}
        >



          <Text style={{ color: category === item ? 'blue' : 'black' }}>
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

});

