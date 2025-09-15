import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getStudents } from '../services/studentStorage'; // adjust path

export default function ViewDataScreen() {
  const [students, setStudents] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getStudents();
      setStudents(data);
    };
    fetchStudents();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={item.photo ? { uri: item.photo } : require('../assets/images/student.png')}
        style={styles.avatar}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.details}>{`${item.classValue} Std - ${item.section}/ ${item.schoolName}`}</Text>
      </View>
      <TouchableOpacity
        style={styles.arrowButton}
        onPress={() =>
          router.push({
            pathname: 'mapView',
            params: {
              latitude: item.location?.latitude?.toString() ?? '',
              longitude: item.location?.longitude?.toString() ?? '',
            },
          })
        }
      >
        <Text style={styles.arrow}>&rarr;</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerText}>View Data</Text>
      </View>
      <FlatList
        data={students}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#e2f1f0' },
  header: {
    backgroundColor: '#144a4b',
    height: 55,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: 22,
  },
  headerText: { color: '#fff', fontSize: 19, fontWeight: 'bold' },
  listContent: { paddingVertical: 10 },
  card: {
    backgroundColor: '#F8FCFC',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 13,
    marginVertical: 7,
    borderRadius: 18,
    paddingVertical: 13,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 15,
    backgroundColor: '#e2f1f0',
  },
  name: { fontWeight: 'bold', fontSize: 15, color: '#195A5C', marginBottom: 3 },
  details: { color: '#6A96A8', fontSize: 13 },
  arrowButton: {
    width: 42,
    height: 42,
    backgroundColor: '#144a4b',
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  arrow: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});
