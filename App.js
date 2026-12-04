import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Button,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
  FlatList,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';


import { db } from './firestoreConfig';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const CATEGORIES = ['Concert', 'Protest', 'Crowd', 'Road closure', 'Danger'];


export default function App() {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null);

  async function loadEvents() {
    try {
      const snapshot = await getDocs(collection(db, 'events'));

      const loadedEvents = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));

      setEvents(loadedEvents);
    } catch (error) {
      console.error('Error loading events:', error);
      Alert.alert('Error', 'Could not load events from Firebase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleSave() {
    const cleanDescription = description.trim();

    if (category === null) {
      Alert.alert(
        'Missing information',
        'Please select a category.'
      );
      return;

    }

    if (selectedLocation === null) {
      Alert.alert(
        'Missing information',
        'Please select a location on the map.'
      );
      return;
    }

    const newEvent = {
      category: category,
      description: cleanDescription,
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
      createdAt: new Date().toISOString(),
    };
    console.log('New event:', newEvent);

    try {
      const docRef = await addDoc(collection(db, 'events'), newEvent);

      setEvents((previousEvents) => [
        ...previousEvents,
        { ...newEvent, id: docRef.id },
      ]);

      Alert.alert(
        'Event saved',
        `Category: ${category}\nDescription: ${cleanDescription || 'No description'}`
      );

      setDescription('');
      setCategory(null);
      setSelectedLocation(null);
    } catch (error) {
      console.error('Error saving event:', error);
      Alert.alert('Error', 'Could not save event to Firebase.');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Add Event</Text>


        <MapView
          key={events.length}

          style={styles.map}
          initialRegion={{
            latitude: 53.3498,
            longitude: -6.2603,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          onLongPress={(e) => setSelectedLocation(e.nativeEvent.coordinate)}
        >

          {events.map((item) => (
            <Marker
              key={item.id}
              coordinate={{
                latitude: item.latitude,
                longitude: item.longitude,
              }}
              title={item.category}
              description={item.description || 'No description'}
            />
          ))}

          {selectedLocation && (
            <Marker
              coordinate={selectedLocation}
              pinColor="blue"
            />
          )}

        </MapView>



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

        <TextInput
          style={styles.input}
          placeholder="What is happening? (optional)"
          value={description}
          onChangeText={setDescription}
        />

        <Button title="Save" onPress={handleSave} />

        {loading ? (
          <Text style={styles.empty}>Loading events...</Text>
        ) : (
          <FlatList
            style={styles.list}
            data={events}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.cardCategory}>
                  {item.category}
                </Text>
                <Text>
                  {item.description || 'No description'}
                </Text>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>No events yet</Text>
            }
            keyboardShouldPersistTaps="handled"
          />
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    padding: 20,
  },

  map: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 10,
  },


  content: {
    width: '100%',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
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

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    width: '100%',
    marginBottom: 16,
  },

  list: {
    width: '100%',
    maxHeight: 200,
    marginTop: 20,
    flexGrow: 0,
  },

  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },

  cardCategory: {
    fontWeight: '600',
    marginBottom: 4,
  },

  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});