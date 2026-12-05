import api from './api';

export const getCsrfCookie = async () => {
    await api.get('/sanctum/csrf-cookie');
};

export const loginUser = async (credentials) => {
    await getCsrfCookie();

    const response = await api.post('/api/login', credentials);

    return response.data;
};

export const getCurrentUser = async () => {
    const response = await api.get('/api/user');

    return response.data.user;
};

export const logoutUser = async () => {
    const response = await api.post('/api/logout');

    return response.data;
};