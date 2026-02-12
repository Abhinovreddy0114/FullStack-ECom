import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import cartService from 'services/cartService';
import productService from 'services/productService';
import { Button } from 'app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from 'app/components/ui/card';
import { Trash2, ShoppingBag, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState({}); // Cache for product details

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const items = await cartService.getCart();
      setCartItems(items);

      const productDetails = {};
      for (const item of items) {
        try {
          const product = await productService.getProductById(item.productId);
          productDetails[item.productId] = product;
        } catch (err) {
          console.error(`Failed to load product ${item.productId}`, err);
        }
      }
      setProducts(productDetails);
    } catch (error) {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQty) => {
    try {
      if (newQty < 1) return;
      const product = products[productId];
      if (product && newQty > product.stock) {
        toast.error(`Only ${product.stock} items left in stock`);
        return;
      }

      await cartService.updateCartItem(productId, newQty);
      loadCart(); // Reload to refresh state
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await cartService.removeFromCart(productId);
      toast.success('Item removed from cart');
      loadCart();
      window.dispatchEvent(new Event('cartUpdated')); // Trigger navbar update if any
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) {
    return <div className="cart-page-container">Loading cart...</div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page-container empty-cart-container">
        <ShoppingBag className="empty-cart-icon mx-auto" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="empty-cart-text">Looks like you haven't added anything to your cart yet.</p>
        <Button onClick={() => navigate('/products')}>
          Start Shopping
        </Button>
      </div>
    );
  }

  const subtotal = calculateTotal();
  const tax = subtotal * 0.1; // Mock tax 10%
  const total = subtotal + tax;

  return (
    <div className="cart-page-container">
      <h1 className="cart-title">Shopping Cart ({cartItems.length} items)</h1>

      <div className="cart-grid">
        {}
        <div className="cart-items-wrapper">
          {cartItems.map((item) => {
            const product = products[item.productId];
            if (!product) return null; // Skip if product details failed to load

            return (
              <div key={item.productId} className="cart-item-card">
                <div className="cart-item-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-item-image"
                  />
                </div>

                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <div>
                      <h3 className="cart-item-title">{product.name}</h3>
                      <p className="cart-item-category">{product.category}</p>
                    </div>
                    <span className="cart-item-price">${product.price}</span>
                  </div>

                  <div className="cart-item-controls">
                    <div className="cart-quantity-control">
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <div className="cart-qty-display">
                        {item.quantity}
                      </div>
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveItem(item.productId)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {}
        <div className="cart-summary">
          <Card className="order-summary-card">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="order-summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="order-summary-row">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="order-summary-row width-full border-t my-4"></div>
              <div className="order-summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
