import AsyncStorage from '@react-native-async-storage/async-storage';

const STUDENT_KEY = 'students';

export const getStudents = async () => {
  const json = await AsyncStorage.getItem(STUDENT_KEY);
  return json ? JSON.parse(json) : [];
};

export const addStudent = async (student) => {
  const students = await getStudents();
  students.push(student);
  await AsyncStorage.setItem(STUDENT_KEY, JSON.stringify(students));
  return true;
};
