import { Camera } from 'expo-camera';
import React, { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ImageUpload({ photo, onPhotoTaken }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      const photoData = await cameraRef.current.takePictureAsync();
      onPhotoTaken(photoData.uri);
      setShowCamera(false);
    }
  };

  if (hasPermission === null) return <View><Text>Requesting camera permission</Text></View>;
  if (hasPermission === false) return <View><Text>No access to camera</Text></View>;

  return (
    <View style={styles.container}>
      {showCamera ? (
        <>
          <Camera style={styles.camera} ref={cameraRef} />
          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <Text style={styles.captureText}>Capture</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          {photo ? <Image source={{ uri: photo }} style={styles.preview} /> : <Text>No Photo</Text>}
          <TouchableOpacity style={styles.uploadButton} onPress={() => setShowCamera(true)}>
            <Text style={styles.uploadText}>Upload Photo</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {alignItems: 'center', marginVertical: 20},
  camera: {width: 300, height: 400},
  captureButton: {backgroundColor: '#2663FF', padding: 15, marginTop: 10, borderRadius: 10},
  captureText: {color: '#fff', fontWeight: 'bold'},
  uploadButton: {backgroundColor: '#2663FF', padding: 15, borderRadius: 10},
  uploadText: {color: '#fff', fontWeight: 'bold'},
  preview: {width: 150, height: 150, borderRadius: 10, marginBottom: 10},
});
