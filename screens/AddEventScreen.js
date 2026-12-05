
import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Button,
  StyleSheet,
} from 'react-native';

// ADD EVENT SCREEN
// This component displays the form for creating a new event
// It receives the form data and functions from App.js
export default function AddEventScreen({
  categories,
  category,
  setCategory,
  description,
  setDescription,
  onSave,
}) {
  return (
    <View>

      {/* CATEGORY SELECTION */}
      {/* Display all available event categories as buttons */}
      <View style={styles.chips}>
        {categories.map((item) => (
          <Pressable
            key={item}

            // Highlight the currently selected category
            style={[
              styles.chip,
              category === item && styles.chipSelected,
            ]}

            // Update the selected category when pressed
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


      {/* EVENT DESCRIPTION */}
      {/* Allow the user to enter an optional description */}
      <TextInput
        style={styles.input}
        placeholder="What is happening? (optional)"
        value={description}
        onChangeText={setDescription}
      />


      {/* SAVE EVENT BUTTON */}
      {/* Call the save function from App.js */}
      <Button title="Save" onPress={onSave} />

    </View>
  );
}


// SCREEN STYLES
// Control the appearance of the event form
const styles = StyleSheet.create({

  // Category container: arrange buttons in rows
  // Wrap buttons onto a new line when needed
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 16,
  },

  // Default category button: spacing, border and rounded corners
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#999',
    margin: 4,
  },

  // Selected category button: blue background and border
  chipSelected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },

  // Text colour for categories that are not selected
  chipText: {
    color: '#333',
  },

  // Text colour for the selected category
  chipTextSelected: {
    color: '#fff',
  },

  // Description input: border, rounded corners and spacing
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    width: '100%',
    marginBottom: 16,
  },
});
