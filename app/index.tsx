import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [locationStatus, setLocationStatus] = useState('Checking location...');
  const [locationEnabled, setLocationEnabled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationStatus('Location permission denied.');
        setLocationEnabled(false);
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      if (location) {
        setLocationEnabled(true);
        setLocationStatus('Location is ON');
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/images/student.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Student</Text>
        <Text style={styles.title}>App...</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.push('login')}>
          <Text style={styles.buttonText}>LOG IN</Text>
        </TouchableOpacity>
        <Text style={styles.bottomText}>
          Don’t have an account?
          <Text
            style={styles.signUp}
            onPress={() => router.push('signup')}
          > SignUp
          </Text>
        </Text>
      </View>
      <Text style={styles.locationStatus}>
        {locationEnabled ? 'Location is ON' : locationStatus}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#196974'
  },
  imageContainer: {
    flex: 2,
   
    paddingTop: 56,
    backgroundColor: '#196974'
  },
  image: {
    width: "100%",
    height: 180,
    marginTop: 24
  },
  body: {
    flex: 3,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderTopLeftRadius: 80,
    borderTopRightRadius: 0,
    marginTop: -40,
    paddingTop: 80
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#174D4E',
    alignSelf: 'flex-start',
    marginLeft: 32,
    marginBottom: 0,
    lineHeight: 38
  },
  button: {
    width: '80%',
    backgroundColor: '#196974',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 40
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600'
  },
  bottomText: {
    marginTop: 20,
    color: '#999',
    fontSize: 15
  },
  signUp: {
    color: '#196974',
    fontWeight: 'bold'
  },
  locationStatus: {
    alignSelf: 'center',
    color: '#fff',
    fontSize: 13,
    marginVertical: 15
  }
});
