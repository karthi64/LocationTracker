import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('students.db');

export function initDB() {
  db.transaction(tx => {
    tx.executeSql(
      'CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, photo TEXT, lat REAL, lng REAL, class TEXT, school TEXT);'
    );
  });
}

export function addStudent(student, callback) {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO students (name, photo, lat, lng, class, school) values (?, ?, ?, ?, ?, ?);',
      [student.name, student.photo, student.lat, student.lng, student.class, student.school],
      (_, result) => callback(result)
    );
  });
}

export function getStudents(callback) {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM students;',
      [],
      (_, { rows }) => callback(rows._array)
    );
  });
}
