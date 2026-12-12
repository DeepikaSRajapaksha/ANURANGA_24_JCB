
import api from './api';
import * as SecureStore from 'expo-secure-store';

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface LoginResponse {
  message: string;
  token: string;
  user: AdminUser;
}

// Login using the existing Laravel users table.
export const loginUser = async (
  email: string,
  password: string
): Promise<AdminUser> => {

  const response = await api.post<LoginResponse>(
    '/mobile/login',
    {
      email: email.trim(),
      password,
    }
  );

  const { token, user } = response.data;

  if (!token || user.role !== 'admin') {
    throw new Error('Invalid admin authentication response.');
  }

  // Save the real Sanctum token securely.
  await SecureStore.setItemAsync('admin_token', token);

  return user;
};

// Get the currently authenticated admin.
export const getCurrentUser = async (): Promise<AdminUser> => {

  const response = await api.get('/mobile/user');

  return response.data.user;
};

// Logout and revoke the current token.
export const logoutUser = async (): Promise<void> => {

  try {
    await api.post('/mobile/logout');
  } finally {
    await SecureStore.deleteItemAsync('admin_token');
  }
};


