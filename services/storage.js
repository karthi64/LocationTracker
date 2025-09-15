import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'users';

export const getUsers = async () => {
  const json = await AsyncStorage.getItem(USERS_KEY);
  return json != null ? JSON.parse(json) : [];
};

export const addUser = async (user) => {
  const users = await getUsers();
  if (users.find(u => u.username === user.username)) {
    return false;
  }
  users.push(user);
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  return true;
};

export const findUser = async (username, password) => {
  const users = await getUsers();
  return users.find(u => u.username === username && u.password === password) || null;
};
