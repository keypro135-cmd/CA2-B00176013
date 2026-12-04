
import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
export default function MapScreen({
  events,
  selectedLocation,
  setSelectedLocation,
}) {
  return (
    <View style={styles.container}>
      <MapView
        key={events.length}
        style={styles.map}
        initialRegion={{
          latitude: 53.3498,
          longitude: -6.2603,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        onLongPress={(e) =>
          setSelectedLocation(e.nativeEvent.coordinate)
        }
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
            title="Selected Location"
            description="New event location"
          />
        )}
      </MapView>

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },

  map: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 10,
  },

  cancelButton: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },

  cancelButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});
