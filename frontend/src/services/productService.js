import api from './api';

const productService = {
  
  getProducts: async (filters = {}) => {
    try {
      const response = await api.get('/products/', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Fetch products error:', error);
      return [];
    }
  },

  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch product' };
    }
  },

  getCategories: async () => {
    try {
      const response = await api.get('/products/');
      const products = response.data;
      const categories = [...new Set(products.map(p => p.category))];
      return categories.map((name, index) => ({
        id: index + 1,
        name,
      }));
    } catch (error) {
      console.error('Fetch categories error:', error);
      return [];
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await api.post('/products/', productData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create product' };
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}/`, productData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update product' };
    }
  },

  deleteProduct: async (id) => {
    try {
      await api.delete(`/products/${id}/`);
      return { message: 'Product deleted successfully' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete product' };
    }
  },
};

export default productService;
