import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function LocationPicker({ location, onLocationChange }) {
  const [region, setRegion] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Location permission not granted');
        return;
      }

      let userLocation = await Location.getCurrentPositionAsync({});
      const initialRegion = {
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      setRegion(initialRegion);
      onLocationChange(initialRegion);
    })();
  }, []);

  if (!region) {
    return <View style={styles.loadingContainer} />;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={(newRegion) => {
          setRegion(newRegion);
          onLocationChange({
            latitude: newRegion.latitude,
            longitude: newRegion.longitude,
          });
        }}
      >
        <Marker 
          coordinate={region} 
          draggable 
          onDragEnd={(e) => {
            const coord = e.nativeEvent.coordinate;
            setRegion({
              ...region,
              latitude: coord.latitude,
              longitude: coord.longitude,
            });
            onLocationChange(coord);
          }}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%', 
    height: 300, 
    marginVertical: 15,
  },
  loadingContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  map: {
    flex: 1,
  },
});
