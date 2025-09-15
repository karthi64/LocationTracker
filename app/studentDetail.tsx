import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentDetail({ student }) {
  const openExternalMap = () => {
    const url = `https://maps.google.com/?q=${student.lat},${student.lng}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{student.name}</Text>
      <Text style={styles.label}>Class: {student.class}</Text>
      <Text style={styles.label}>School: {student.school}</Text>
      <TouchableOpacity onPress={openExternalMap} style={styles.button}>
        <Text style={styles.buttonText}>Open in Maps</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {padding:20, backgroundColor:'#fff', borderRadius:10},
  name: {fontSize:24, fontWeight:'bold', color:'#2663FF', marginBottom:10},
  label: {fontSize:16, color:'#444', marginBottom:6},
  button: {backgroundColor:'#2663FF', padding:10, borderRadius:10, marginTop:10},
  buttonText: {color:'#fff', textAlign:'center', fontWeight:'600'}
});
