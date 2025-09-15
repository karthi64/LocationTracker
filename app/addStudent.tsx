import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { addStudent } from '../services/studentStorage'; // adjust path

const FORM_DATA_KEY = 'addStudentFormData';

export default function AddStudent() {
  const router = useRouter();

  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [classValue, setClassValue] = useState('');
  const [section, setSection] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [parentContact, setParentContact] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [message, setMessage] = useState('');

  useFocusEffect(
    useCallback(() => {
      const restoreForm = async () => {
        const saved = await AsyncStorage.getItem(FORM_DATA_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setName(data.name ?? '');
          setClassValue(data.classValue ?? '');
          setSection(data.section ?? '');
          setSchoolName(data.schoolName ?? '');
          setGender(data.gender ?? '');
          setDob(data.dob ?? '');
          setBloodGroup(data.bloodGroup ?? '');
          setFatherName(data.fatherName ?? '');
          setMotherName(data.motherName ?? '');
          setParentContact(data.parentContact ?? '');
          setAddress1(data.address1 ?? '');
          setAddress2(data.address2 ?? '');
          setCity(data.city ?? '');
          setState(data.state ?? '');
          setZip(data.zip ?? '');
          setEmergencyContact(data.emergencyContact ?? '');
          const savedPhoto = await AsyncStorage.getItem('addStudentPhoto');
          if (savedPhoto) setPhoto(savedPhoto);
          const savedLocation = await AsyncStorage.getItem('selectedLocation');
          if (savedLocation) {
            setLocation(JSON.parse(savedLocation));
            await AsyncStorage.removeItem('selectedLocation');
          }
        }
      };
      restoreForm();
    }, [])
  );

  // Single saveForm function declared here
  const saveForm = async () => {
    const data = {
      name,
      classValue,
      section,
      schoolName,
      gender,
      dob,
      bloodGroup,
      fatherName,
      motherName,
      parentContact,
      address1,
      address2,
      city,
      state,
      zip,
      emergencyContact,
    };
    await AsyncStorage.setItem(FORM_DATA_KEY, JSON.stringify(data));
    if (photo) await AsyncStorage.setItem('addStudentPhoto', photo);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Camera permission is required!');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      allowsEditing: true,
      aspect: [4, 3],
    });
    if (!result.cancelled) {
      setPhoto(result.uri);
      await AsyncStorage.setItem('addStudentPhoto', result.uri);
    }
  };

  const onSubmit = async () => {
    if (!photo || !name || !location) {
      setMessage('Please upload photo, enter name, and choose location');
      return;
    }
    const student = {
      photo,
      name,
      classValue,
      section,
      schoolName,
      gender,
      dob,
      bloodGroup,
      fatherName,
      motherName,
      parentContact,
      address1,
      address2,
      city,
      state,
      zip,
      emergencyContact,
      location,
    };
    await addStudent(student);
    await AsyncStorage.removeItem(FORM_DATA_KEY);
    await AsyncStorage.removeItem('addStudentPhoto');
    setMessage('Student added successfully!');

    setTimeout(() => {
      router.replace('dashboard');
    }, 1200);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity style={styles.imageUploadButton} onPress={pickImage}>
        <Text style={styles.imageUploadButtonText}>Upload Photo</Text>
      </TouchableOpacity>
      {photo && <Image source={{ uri: photo }} style={styles.previewImage} />}
      <TextInput placeholder="Name *" value={name} onChangeText={setName} style={styles.input} />
      <View style={styles.row}>
        <TextInput placeholder="Class" value={classValue} onChangeText={setClassValue} style={[styles.input, styles.halfInput]} />
        <TextInput placeholder="Section" value={section} onChangeText={setSection} style={[styles.input, styles.halfInput]} />
      </View>
      <TextInput placeholder="School name" value={schoolName} onChangeText={setSchoolName} style={styles.input} />
      <View style={styles.genderRow}>
        <Text style={styles.genderLabel}>Gender :</Text>
        <TouchableOpacity style={styles.genderButton} onPress={() => setGender('Male')}>
          <Text style={[styles.genderText, gender === 'Male' && styles.genderSelected]}>Male</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.genderButton} onPress={() => setGender('Female')}>
          <Text style={[styles.genderText, gender === 'Female' && styles.genderSelected]}>Female</Text>
        </TouchableOpacity>
      </View>
      <TextInput placeholder="DOB" value={dob} onChangeText={setDob} style={styles.input} />
      <TextInput placeholder="Blood Group" value={bloodGroup} onChangeText={setBloodGroup} style={styles.input} />
      <TextInput placeholder="Father's name" value={fatherName} onChangeText={setFatherName} style={styles.input} />
      <TextInput placeholder="Mother's name" value={motherName} onChangeText={setMotherName} style={styles.input} />
      <TextInput placeholder="Parent's contact no" keyboardType="phone-pad" value={parentContact} onChangeText={setParentContact} style={styles.input} />
      <TextInput placeholder="Address 1" value={address1} onChangeText={setAddress1} style={styles.input} />
      <TextInput placeholder="Address 2" value={address2} onChangeText={setAddress2} style={styles.input} />
      <TextInput placeholder="City" value={city} onChangeText={setCity} style={styles.input} />
      <TextInput placeholder="State" value={state} onChangeText={setState} style={styles.input} />
      <TextInput placeholder="Zip" keyboardType="number-pad" value={zip} onChangeText={setZip} style={styles.input} />
      <TextInput placeholder="Emergency contact no" keyboardType="phone-pad" value={emergencyContact} onChangeText={setEmergencyContact} style={styles.input} />
      <TouchableOpacity
        style={styles.locationRow}
        onPress={async () => {
          await saveForm();
          router.push('mapView');
        }}
      >
        <Text style={styles.locationLabel}>Add Location</Text>
        <View style={styles.locationBox}>
          <Text style={{ color: '#aaa' }}>
            {location
              ? `Lat: ${location.latitude.toFixed(4)}, Lng: ${location.longitude.toFixed(4)}`
              : 'Click here to add the location'}
          </Text>
        </View>
        <View style={styles.locationCircle} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
        <Text style={styles.submitButtonText}>SUBMIT</Text>
      </TouchableOpacity>
      {!!message && (
        <Text style={{ color: message.includes('successfully') ? '#4BB543' : '#d90000', fontWeight: '600', marginTop: 10 }}>
          {message}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 18, backgroundColor: '#e2f1f0', alignItems: 'center' },
  imageUploadButton: {
    backgroundColor: '#144a4b',
    padding: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginBottom: 15,
  },
  imageUploadButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  previewImage: {
    width: 200,
    height: 150,
    borderRadius: 12,
    marginBottom: 20,
  },
  input: { backgroundColor: '#fff', width: '93%', height: 50, borderColor: '#C0DFE3', borderWidth: 1.2, borderRadius: 9, marginVertical: 6, paddingHorizontal: 18, fontSize: 15, color: '#144a4b' },
  row: { flexDirection: 'row', width: '93%', justifyContent: 'space-between' },
  halfInput: { width: '48%' },
  genderRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8, width: '93%' },
  genderLabel: { marginRight: 10, fontSize: 15, fontWeight: '700', color: '#144a4b' },
  genderButton: { marginHorizontal: 10 },
  genderText: { fontSize: 15, color: '#144a4b', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 12, borderWidth: 1, borderColor: '#C0DFE3' },
  genderSelected: { backgroundColor: '#144a4b', color: '#fff', borderColor: '#144a4b' },
  locationRow: { flexDirection: 'row', alignItems: 'center', width: '93%', marginTop: 12, marginBottom: 10 },
  locationLabel: { fontWeight: '700', color: '#144a4b', fontSize: 15 },
  locationBox: { flex: 1, marginLeft: 8, backgroundColor: '#fff', borderRadius: 9, borderWidth: 1.2, borderColor: '#C0DFE3', padding: 14 },
  locationCircle: { width: 18, height: 18, borderRadius: 11, backgroundColor: '#144a4b', marginLeft: 10 },
  submitButton: { backgroundColor: '#144a4b', borderRadius: 22, width: '93%', height: 51, justifyContent: 'center', alignItems: 'center', marginTop: 26, marginBottom: 34 },
  submitButtonText: { color: '#fff', fontSize: 19, fontWeight: '700', letterSpacing: 1 },
});
