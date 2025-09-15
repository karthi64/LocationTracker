import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentList({ navigation, students }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('studentDetail', { id: item.id })} style={styles.studentItem}>
            <Image source={{ uri: item.photo }} style={styles.photo} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, padding:20, backgroundColor:'#fff'},
  studentItem: {flexDirection:'row', alignItems:'center', marginBottom:15, paddingVertical:10, borderBottomColor:'#eee', borderBottomWidth:1},
  photo: {width:50, height:50, borderRadius:25, marginRight:15},
  name: {fontSize:18, color:'#2663FF'}
});
