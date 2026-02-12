import api from './api';

const orderService = {
  
  getOrders: async () => {
    try {
      const response = await api.get('/orders/');
      return response.data;
    } catch (error) {
      console.error('Fetch orders error:', error);
      return [];
    }
  },

  getOrderById: async (id) => {
    try {
      const response = await api.get(`/orders/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch order' };
    }
  },

  createOrder: async (orderData) => {
    try {
      const response = await api.post('/orders/', orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create order' };
    }
  },

  updateOrderStatus: async (id, status) => {
    try {
      const response = await api.patch(`/orders/${id}/`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update order status' };
    }
  },

  processPayment: async (orderId, paymentDetails) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        success: true,
        transactionId: 'TXN' + Date.now(),
        message: 'Payment processed successfully',
      };
    } catch (error) {
      throw error.response?.data || { message: 'Payment processing failed' };
    }
  },
};

export default orderService;
