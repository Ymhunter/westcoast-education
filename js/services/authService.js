import { users as initialUsers } from '../data/users.js';
import { loadData, saveData, removeData } from '../utils/storage.js';

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUserId';

export const getUsers = () => loadData(USERS_KEY, initialUsers);

const findUserByEmail = (email) => getUsers().find((user) => user.email === email.toLowerCase());

const setCurrentUser = (user) => saveData(CURRENT_USER_KEY, user.id);

export const getCurrentUser = () => {
  const currentUserId = loadData(CURRENT_USER_KEY, null);
  return getUsers().find((user) => user.id === currentUserId) ?? null;
};

export const register = ({ name, email, password }) => {
  if (findUserByEmail(email)) throw new Error('E-postadressen används redan.');

  const user = { id: Date.now(), name, email: email.toLowerCase(), password, role: 'student' };
  saveData(USERS_KEY, [...getUsers(), user]);
  setCurrentUser(user);
  return user;
};

export const login = ({ email, password }) => {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) throw new Error('Fel e-post eller lösenord.');

  setCurrentUser(user);
  return user;
};

export const logout = () => removeData(CURRENT_USER_KEY);

export const requireLogin = () => {
  const user = getCurrentUser();
  if (!user) location.href = `login.html?redirect=${encodeURIComponent(location.href)}`;
  return user;
};

export const requireAdmin = () => {
  const user = requireLogin();
  if (user && user.role !== 'admin') location.href = 'index.html';
  return user?.role === 'admin' ? user : null;
};