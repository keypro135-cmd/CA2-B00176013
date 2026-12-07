
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// MAP SCREEN
// Display the map, saved events and selected location
export default function MapScreen({
  events,
  selectedLocation,
  setSelectedLocation,
  onComplete,
}) {

  // SELECTED EVENT
  // Remember which event the user tapped on
  const [selectedEventId, setSelectedEventId] = useState(null);

  // Find the selected event in the event list
  const selectedEvent = events.find(
    (item) => item.id === selectedEventId
  );

  return (
    <View style={styles.container}>

      {/* MAP SETUP */}
      {/* Display the map centred on Dublin */}
      <MapView
        key={events.length}
        style={styles.map}
        initialRegion={{
          latitude: 53.3498,
          longitude: -6.2603,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}

        // Select a new location by holding a finger on the map
        onLongPress={(e) => {
          setSelectedLocation(e.nativeEvent.coordinate);
          setSelectedEventId(null);
        }}
      >

        {/* SAVED EVENT MARKERS */}
        {/* Show only active events on the map */}
        {events
          .filter((item) => item.completed !== true)
          .map((item) => (
            <Marker
              key={item.id}
              coordinate={{
                latitude: item.latitude,
                longitude: item.longitude,
              }}
              onPress={() => setSelectedEventId(item.id)}
            />
          ))}

        {/* SELECTED LOCATION MARKER */}
        {/* Show a blue marker for a new event location */}
        {selectedLocation && (
          <Marker
            coordinate={selectedLocation}
            pinColor="blue"
            title="Selected Location"
          />
        )}

      </MapView>

      {/* CANCEL LOCATION SELECTION */}
      {/* Remove the blue marker without deleting saved events */}
      {selectedLocation && (
        <Pressable
          style={styles.cancelButton}
          onPress={() => setSelectedLocation(null)}
        >
          <Text style={styles.cancelButtonText}>
            Cancel Selection
          </Text>
        </Pressable>
      )}

      {/* SELECTED EVENT DETAILS */}
      {/* Show event information when a red marker is selected */}
      {selectedEvent && (
        <View style={styles.eventCard}>

          <Text style={styles.eventTitle}>
            {selectedEvent.category}
          </Text>

          <Text style={styles.eventDescription}>
            {selectedEvent.description || 'No description'}
          </Text>

          {/* COMPLETE EVENT BUTTON */}
          {/* Update the event status in Firebase */}
          <Pressable
            disabled={selectedEvent.completed === true}
            style={({ pressed }) => [
              styles.completeButton,
              pressed && styles.completeButtonPressed,
              selectedEvent.completed === true &&
              styles.completedButton,
            ]}
            onPress={() => onComplete(selectedEvent.id)}
          >
            <Text style={styles.completeButtonText}>
              {selectedEvent.completed === true
                ? 'Completed'
                : 'Mark as Completed'}
            </Text>
          </Pressable>

          {/* CLOSE EVENT DETAILS */}
          <Pressable
            style={styles.closeButton}
            onPress={() => setSelectedEventId(null)}
          >
            <Text style={styles.closeButtonText}>
              Close
            </Text>
          </Pressable>

        </View>
      )}

    </View>
  );
}


// MAP SCREEN STYLES
const styles = StyleSheet.create({

  // Main container
  container: {
    width: '100%',
  },

  // Map size and spacing
  map: {
    width: '100%',
    height: 430,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 10,
  },

  // Cancel location button
  cancelButton: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },

  // Cancel button text
  cancelButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },

  // Selected event information card
  eventCard: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    marginBottom: 10,
  },

  // Event category title
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  // Event description
  eventDescription: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 12,
  },

  // Mark as Completed button
  completeButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  // Visual feedback when the button is pressed
  completeButtonPressed: {
    backgroundColor: '#1e40af',
    opacity: 0.8,
  },

  // Button appearance after event completion
  completedButton: {
    backgroundColor: '#16a34a',
  },

  // Complete button text
  completeButtonText: {
    color: '#fff',
    fontWeight: '600',
  },

  // Close event details button
  closeButton: {
    alignItems: 'center',
    marginTop: 12,
    padding: 5,
  },

  // Close button text
  closeButtonText: {
    color: '#6b7280',
    fontSize: 14,
  },
});
