import api from './api';

const cartService = {
  
  getCart: async () => {
    try {
      
      const cartStr = localStorage.getItem('cart');
      return cartStr ? JSON.parse(cartStr) : [];
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch cart' };
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      
      const cart = await cartService.getCart();
      const existingItem = cart.find(item => item.productId === productId);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({ productId, quantity });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      return cart;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add to cart' };
    }
  },

  updateCartItem: async (productId, quantity) => {
    try {
      
      const cart = await cartService.getCart();
      const item = cart.find(item => item.productId === productId);
      
      if (item) {
        if (quantity <= 0) {
          return cartService.removeFromCart(productId);
        }
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
      }
      
      return cart;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update cart' };
    }
  },

  removeFromCart: async (productId) => {
    try {
      
      const cart = await cartService.getCart();
      const filteredCart = cart.filter(item => item.productId !== productId);
      localStorage.setItem('cart', JSON.stringify(filteredCart));
      return filteredCart;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to remove from cart' };
    }
  },

  clearCart: async () => {
    try {
      
      localStorage.removeItem('cart');
      return [];
    } catch (error) {
      throw error.response?.data || { message: 'Failed to clear cart' };
    }
  },
};

export default cartService;
