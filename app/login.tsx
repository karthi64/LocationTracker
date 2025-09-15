import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { findUser } from '../services/storage'; // adjust path

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // For inline success/error messages
  const [messageColor, setMessageColor] = useState('#ff3333'); // red error by default

  const handleLogin = async () => {
    setMessage('');
    if (!username || !password) {
      setMessage('Enter username and password.');
      setMessageColor('#ff3333');
      return;
    }
    const user = await findUser(username, password);
    if (user) {
      setMessage(`Welcome ${user.username}! Redirecting...`);
      setMessageColor('#4BB543'); // green success
      setTimeout(() => {
        router.replace('dashboard');
      }, 1200); // small delay before navigation
    } else {
      setMessage('Invalid credentials!');
      setMessageColor('#ff3333');
    }
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.topImageWrapper}>
        <View style={styles.curveBackground}></View>
        <Image
          source={require('../assets/images/student.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>SIGN IN</Text>
        <TextInput
          placeholder="User Name"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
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
        <TouchableOpacity style={styles.forgotRow}>
          <Text style={styles.forgotText}>Forget Password ?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>LOG IN</Text>
        </TouchableOpacity>
        {!!message && (
          <Text style={[styles.messageText, { color: messageColor }]}>
            {message}
          </Text>
        )}
      </View>
      <TouchableOpacity onPress={() => router.push('signup')}>
        <Text style={styles.signupText}>
          Don't have an account? <Text style={styles.signupLink}>SignUp</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#123839',
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 30,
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
  forgotRow: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: -10,
    marginBottom: 18,
  },
  forgotText: {
    color: '#7ea4a0',
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#144a4b',
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.3,
  },
  messageText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  signupText: {
    fontSize: 14,
    color: '#FFFF',
    marginTop: 28,
    textAlign: 'center',
  },
  signupLink: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
});
