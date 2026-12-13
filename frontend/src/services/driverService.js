
import api from './api';

const driverService = {

    // Get all drivers
    getDrivers: async (params = {}) => {
        const response = await api.get('/api/drivers', { params });
        return response.data;
    },

    // Get single driver
    getDriver: async (id) => {
        const response = await api.get(`/api/drivers/${id}`);
        return response.data;
    },

    // Create driver
    createDriver: async (data) => {
        const response = await api.post('/api/drivers', data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Update driver
    updateDriver: async (id, data) => {
        data.append('_method', 'PUT');

        const response = await api.post(`/api/drivers/${id}`, data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return response.data;
    },

    // Delete driver
    deleteDriver: async (id) => {
        const response = await api.delete(`/api/drivers/${id}`);
        return response.data;
    },

};

export default driverService;
