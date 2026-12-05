
import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// MAP SCREEN
// Display the map, saved events and selected location
// Receive event data and location functions from App.js
export default function MapScreen({
  events,
  selectedLocation,
  setSelectedLocation,
}) {
  return (
    <View style={styles.container}>

      {/* MAP SETUP */}
      {/* Show the map centred on Dublin */}
      <MapView
        key={events.length}
        style={styles.map}
        initialRegion={{
          latitude: 53.3498,
          longitude: -6.2603,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}

        // Save the coordinates when the user holds a finger on the map
        onLongPress={(e) =>
          setSelectedLocation(e.nativeEvent.coordinate)
        }
      >

        {/* SAVED EVENT MARKERS */}
        {/* Display all events loaded from Firebase as red markers */}
        {events.map((item) => (
          <Marker
            key={item.id}
            coordinate={{
              latitude: item.latitude,
              longitude: item.longitude,
            }}

            // Show the event category and description when tapped
            title={item.category}
            description={item.description || 'No description'}
          />
        ))}


        {/* SELECTED LOCATION MARKER */}
        {/* Show a blue marker when the user selects a new location */}
        {selectedLocation && (
          <Marker
            coordinate={selectedLocation}
            pinColor="blue"
            title="Selected Location"
            description="New event location"
          />
        )}

      </MapView>


      {/* CANCEL LOCATION SELECTION */}
      {/* Show the cancel button only when a location is selected */}
      {selectedLocation && (
        <Pressable
          style={styles.cancelButton}

          // Remove the blue marker without deleting any saved events
          onPress={() => setSelectedLocation(null)}
        >
          <Text style={styles.cancelButtonText}>
            Cancel Selection
          </Text>
        </Pressable>
      )}

    </View>
  );
}


// MAP SCREEN STYLES
// Control the appearance of the map and cancel button
const styles = StyleSheet.create({

  // Main container: use the available screen width
  container: {
    width: '100%',
  },

  // Map: width, height, rounded corners and spacing
  map: {
    width: '100%',
    height: 450,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 10,
  },

  // Cancel button: grey background, spacing and rounded corners
  cancelButton: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },

  // Cancel button text: dark colour, size and medium-bold font
  cancelButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});
