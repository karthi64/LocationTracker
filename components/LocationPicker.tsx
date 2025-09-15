import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function LocationPicker({ location, onLocationChange }) {
  const [region, setRegion] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let userLocation = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      onLocationChange(userLocation.coords);
    })();
  }, []);

  return (
    <View style={styles.container}>
      {region && (
        <MapView
          style={styles.map}
          initialRegion={region}
          onRegionChangeComplete={(reg) => {
            setRegion(reg);
            onLocationChange({ latitude: reg.latitude, longitude: reg.longitude });
          }}
        >
          <Marker draggable coordinate={region} onDragEnd={e => onLocationChange(e.nativeEvent.coordinate)} />
        </MapView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {width: '100%', height: 300, marginVertical: 15},
  map: {flex: 1}
});
