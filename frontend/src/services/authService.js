import api from './api';

const authService = {
  
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login/', { username: email, password });

      const { access, refresh } = response.data;

      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);

      const userProfile = await api.get('/auth/profile/');
      const user = userProfile.data;

      localStorage.setItem('user', JSON.stringify(user));

      return { user, tokens: { access, refresh } };
    } catch (error) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      throw error.response?.data || { message: 'Login failed' };
    }
  },

  register: async (userData) => {
    try {

      const payload = {
        username: userData.email, // Use email as username
        email: userData.email,
        password: userData.password,
        role: userData.role,
        first_name: userData.firstName,
        last_name: userData.lastName,
        phone: userData.phone,
        address: userData.address ? JSON.stringify(userData.address) : '', // Simple storage for now or fix backend to accept json
        business_name: userData.businessName,
        business_address: userData.businessAddress ? JSON.stringify(userData.businessAddress) : '',
        tax_id: userData.taxId,
      };

      await api.post('/auth/register/', payload);

      return authService.login(userData.email, userData.password);
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  },

  updateProfile: async (userData) => {
    try {
      const response = await api.patch('/auth/profile/', userData);
      constupdatedUser = response.data;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      throw error.response?.data || { message: 'Profile update failed' };
    }
  },

  logout: async () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
  },

  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      const response = await api.post('/auth/refresh/', {
        refresh: refreshToken,
      });

      const { access } = response.data;
      localStorage.setItem('accessToken', access);

      return access;
    } catch (error) {
      throw error.response?.data || { message: 'Token refresh failed' };
    }
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user?.role === 'admin';
  },

  isSeller: () => {
    const user = authService.getCurrentUser();
    return user?.role === 'seller';
  },

  isConsumer: () => {
    const user = authService.getCurrentUser();
    return user?.role === 'consumer';
  },
};

export default authService;
