import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => router.replace('login') },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      {/* Top curved header */}
      <View style={styles.header}>
        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Image source={require('../assets/images/logout.png')} style={styles.logoutIcon} />
        </TouchableOpacity>

        <Text style={styles.welcome}>Welcome to</Text>
        <Text style={styles.title}>Student Database App</Text>

        {/* Navigation Cards */}
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.navCard} onPress={() => router.push('addStudent')}>
            <Image source={require('../assets/images/add.png')} style={styles.icon} />
            <Text style={styles.cardText}>Add Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navCard} onPress={() => router.push('ViewDataScreen')}>
            <Image source={require('../assets/images/view.png')} style={styles.icon} />
            <Text style={styles.cardText}>View Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navCard} onPress={() => router.push('mapView')}>
            <Image source={require('../assets/images/map.png')} style={styles.icon} />
            <Text style={styles.cardText}>Map View</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Faded mascot at the bottom */}
      <View style={styles.bottomMascot}>
        <Image source={require('../assets/images/student.png')} style={styles.mascot} resizeMode="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2f1f0',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  header: {
    width: '100%',
    backgroundColor: '#144a4b',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 0,
    minHeight: 260,
    paddingTop: 30,
    paddingBottom: 10,
    alignItems: 'center',
    position: 'relative',
  },
  logoutBtn: {
    position: 'absolute',
    right: 22,
    top: 62,
    zIndex: 2,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    elevation: 8,
  },
  logoutIcon: {
    width: 24,
    height: 24,
    tintColor: '#144a4b',
  },
  welcome: {
    color: '#b8f0eb',
    fontSize: 15,
    marginTop: 28,
    marginBottom: 3,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginLeft: 30,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 22,
    alignSelf: 'flex-start',
    marginLeft: 30,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginTop: 4,
  },
  navCard: {
    backgroundColor: '#fff',
    width: width * 0.25,
    height: 100,
    borderRadius: 16,
    marginHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 9,
    shadowOffset: { width: 1, height: 4 },
  },
  icon: {
    width: 32,
    height: 32,
    marginBottom: 10,
  },
  cardText: {
    color: '#144a4b',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
  bottomMascot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '100%',
  },
  mascot: {
    width: 130,
    height: 110,
    opacity: 0.18,
    alignSelf: 'center',
  },
});
