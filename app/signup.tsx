import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { addUser } from '../services/storage'; // Adjust relative path if needed

export default function SignupScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = async () => {
    if (!username || !phone || !password || !confirmPassword) {
      Alert.alert("All fields are required!");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match!");
      return;
    }
    const ok = await addUser({ username, phone, password });
    if (ok) {
      Alert.alert("Success", "Account created!", [
        { text: "OK", onPress: () => router.replace('login') }
      ]);
    } else {
      Alert.alert("Error", "User already exists!");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.outerContainer} keyboardShouldPersistTaps="handled">
      <View style={styles.topImageWrapper}>
        <View style={styles.curveBackground}></View>
        <Image
          source={require('../assets/images/student.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>SIGN UP</Text>
        <TextInput
          placeholder="User Name"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholderTextColor="#707070"
        />
        <TextInput
          placeholder="Phone no"
          keyboardType="phone-pad"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholderTextColor="#707070"
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#707070"
        />
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholderTextColor="#707070"
        />
        <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
          <Text style={styles.signupButtonText}>SIGN UP</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => router.push('login')}>
        <Text style={styles.signinText}>
          Already have an account? <Text style={styles.signinLink}>SignIn</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  outerContainer: {
    flexGrow: 1,
    backgroundColor: '#123839',
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 40,
  },
  topImageWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: -35,
    position: 'relative',
    zIndex: 10,
  },
  curveBackground: {
    position: 'absolute',
    backgroundColor: '#e2f1f0',
    borderTopLeftRadius: 160,
  },
  image: {
    width: 270,
    height: 120,
    marginBottom: 66,
  },
  card: {
    backgroundColor: '#e2f1f0',
    borderRadius: 18,
    width: '90%',
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#144a4b',
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  input: {
    width: '100%',
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#144a4b',
    marginBottom: 23,
    fontSize: 15,
    color: '#144a4b',
    paddingHorizontal: 5,
  },
  signupButton: {
    width: '100%',
    backgroundColor: '#144a4b',
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signupButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.3,
  },
  signinText: {
    fontSize: 14,
    color: '#FFFF',
    marginTop: 28,
    textAlign: 'center',
  },
  signinLink: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
});
