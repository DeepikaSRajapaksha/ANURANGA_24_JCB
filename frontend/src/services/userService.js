
import api from "./api";

// Get all users
export const getUsers = async () => {
  const response = await api.get("/api/users");

  return response.data.users ?? response.data;
};

// Get one user
export const getUser = async (id) => {
  const response = await api.get(`/api/users/${id}`);

  return response.data.user ?? response.data;
};

// Create user
export const createUser = async (userData) => {
  const response = await api.post("/api/users", userData);

  return response.data;
};

// Update user
export const updateUser = async (id, userData) => {
  const response = await api.patch(`/api/users/${id}`, userData);

  return response.data;
};

// Delete user
export const deleteUser = async (id) => {
  const response = await api.delete(`/api/users/${id}`);

  return response.data;
};
