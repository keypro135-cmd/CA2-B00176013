
import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Button,
  StyleSheet,
  Text,
  View,
  Alert,
  FlatList,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

// Import the two screens used in the app
import MapScreen from './screens/MapScreen';
import AddEventScreen from './screens/AddEventScreen';

// Import Firebase database and functions to save, load and update events
import { db } from './firestoreConfig';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
} from 'firebase/firestore';

// Available event categories
const CATEGORIES = [
  'Concert',
  'Protest',
  'Crowd',
  'Road closure',
  'Danger',
];

// Map position when the app first opens: centred on Dublin
const DUBLIN_REGION = {
  latitude: 53.3498,
  longitude: -6.2603,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function App() {

  // APP STATE
  // Store the event form data, saved events and current screen
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [screen, setScreen] = useState('map');
  // Remember the map position while the user is on the add event screen
  const [mapRegion, setMapRegion] = useState(DUBLIN_REGION);


  // LOAD EVENTS FROM FIREBASE
  // Get all saved events from the Firestore database when the app first opens
  useEffect(() => {
    async function loadEvents() {
      try {
        const snapshot = await getDocs(collection(db, 'events'));

        // Convert Firebase documents into an array of events
        const loadedEvents = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));

        // Update the event list in the app
        setEvents(loadedEvents);
      } catch (error) {
        console.error('Error loading events:', error);
        Alert.alert('Error', 'Could not load events from Firebase.');
      } finally {
        // Stop showing the loading message
        setLoading(false);
      }
    }

    loadEvents();
  }, []);


  // SAVE A NEW EVENT
  // Check user input and save the event to Firebase
  async function handleSave() {
    const cleanDescription = description.trim();

    // Make sure the user has selected an event category
    if (category === null) {
      Alert.alert(
        'Missing information',
        'Please select a category.'
      );
      return;
    }

    // Make sure the user has selected a location on the map
    if (selectedLocation === null) {
      Alert.alert(
        'Missing information',
        'Please select a location on the map.'
      );
      return;
    }

    // Prepare the event data before saving it
    const newEvent = {
      category: category,
      description: cleanDescription,
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
      createdAt: new Date().toISOString(),
      completed: false,
    };

    try {
      // Save the new event in the Firestore events collection
      const docRef = await addDoc(
        collection(db, 'events'),
        newEvent
      );

      // Add the saved event to the local list
      // This updates the map without loading everything again
      setEvents((previousEvents) => [
        ...previousEvents,
        { ...newEvent, id: docRef.id },
      ]);

      // Show a confirmation message
      Alert.alert(
        'Event saved',
        `Category: ${category}\nDescription: ${cleanDescription || 'No description'}`
      );

      // Clear the form and remove the selected blue marker
      setDescription('');
      setCategory(null);
      setSelectedLocation(null);

      // Return to the map after saving the event
      setScreen('map');
    } catch (error) {
      console.error('Error saving event:', error);
      Alert.alert('Error', 'Could not save event to Firebase.');
    }
  }


  // MARK EVENT AS COMPLETED
  // Update the event status in Firebase and in the local event list
  async function handleComplete(eventId) {
    try {
      // Find the selected event in Firebase using its document ID
      const eventRef = doc(db, 'events', eventId);

      // Update the completed field in Firestore
      await updateDoc(eventRef, {
        completed: true,
      });

      // Update the event status in the local list
      // Keep all other event information unchanged
      setEvents((previousEvents) =>
        previousEvents.map((item) =>
          item.id === eventId
            ? { ...item, completed: true }
            : item
        )
      );
    } catch (error) {
      console.error('Error completing event:', error);
      Alert.alert('Error', 'Could not complete the event.');
    }
  }


  // APP INTERFACE
  // Display either the map screen or the add event screen
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>

          {/* Change the title depending on the current screen */}
          <Text style={styles.title}>
            {screen === 'map' ? 'Events Map' : 'Add Event'}
          </Text>

          {screen === 'map' ? (
            <>

              {/* MAP SCREEN */}
              {/* Show saved events and allow location selection */}
              <MapScreen
                events={events}
                region={mapRegion}
                onRegionChange={setMapRegion}
                selectedLocation={selectedLocation}
                setSelectedLocation={setSelectedLocation}
                onComplete={handleComplete}
              />

              {/* Open the form to create a new event */}
              <Button
                title="+ Add Event"
                onPress={() => setScreen('add')}
              />


              {/* EVENT LIST */}
              {/* Show a loading message or display saved events */}
              {loading ? (
                <Text style={styles.empty}>
                  Loading events...
                </Text>
              ) : (
                <FlatList
                  style={styles.list}
                  data={events}

                  // Use the Firebase document ID for each event
                  keyExtractor={(item) => item.id}

                  // Display the category and description of each event
                  // Display event details and completion status
                  renderItem={({ item }) => (
                    <View style={styles.card}>
                      <Text style={styles.cardCategory}>
                        {item.category}
                      </Text>

                      <Text>
                        {item.description || 'No description'}
                      </Text>

                      {/* Show whether the event is active or completed */}
                      <Text style={
                        item.completed === true
                          ? styles.completedStatus
                          : styles.activeStatus
                      }>
                        {item.completed === true ? 'Completed' : 'Active'}
                      </Text>
                    </View>
                  )}

                  // Message displayed when there are no events
                  ListEmptyComponent={
                    <Text style={styles.empty}>
                      No events yet
                    </Text>
                  }

                  keyboardShouldPersistTaps="handled"
                />
              )}
            </>
          ) : (
            <>

              {/* ADD EVENT SCREEN */}
              {/* Return to the map without saving */}
              <Button
                title="Back to Map"
                onPress={() => setScreen('map')}
              />

              {/* Show the form and pass the required data and functions */}
              <AddEventScreen
                categories={CATEGORIES}
                category={category}
                setCategory={setCategory}
                description={description}
                setDescription={setDescription}
                onSave={handleSave}
              />
            </>
          )}

        </View>

        {/* Control the phone status bar appearance */}
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


// APP STYLES
// Control the appearance and layout of the main screen
const styles = StyleSheet.create({

  // Main container: white background and spacing inside the safe area
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  // Content area: fill the screen, centring the add event form vertically
  content: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
  },

  // Screen title: large, bold and centred
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  // Event list: control its width, height and top spacing
  list: {
    width: '100%',
    maxHeight: 200,
    marginTop: 20,
    flexGrow: 0,
  },

  // Event card: border, rounded corners and internal spacing
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },

  // Event category: make the category name stand out
  cardCategory: {
    fontWeight: '600',
    marginBottom: 4,
  },


  // Completed event status: green text
  completedStatus: {
    color: '#16a34a',
    fontWeight: '600',
    marginTop: 6,
  },

  // Active event status: blue text
  activeStatus: {
    color: '#2563eb',
    fontWeight: '600',
    marginTop: 6,
  },


  // Loading and empty list messages
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});
