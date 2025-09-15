import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, SafeAreaView, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapViewScreen() {
  const router = useRouter();
  const [markerPosition, setMarkerPosition] = useState({
    latitude: 13.0827,
    longitude: 80.2707,
  });

  const onMapPress = (e) => {
    setMarkerPosition(e.nativeEvent.coordinate);
  };

  const onSubmitLocation = async () => {
    await AsyncStorage.setItem('selectedLocation', JSON.stringify(markerPosition));
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <MapView
          style={styles.map}
          initialRegion={{
            ...markerPosition,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onPress={onMapPress}
        >
          <Marker coordinate={markerPosition} draggable onDragEnd={onMapPress} />
        </MapView>
        <View style={styles.buttonWrapper}>
          <Button title="ADD" onPress={onSubmitLocation} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  buttonWrapper: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    borderRadius: 25,
    overflow: 'hidden',
  },
});
