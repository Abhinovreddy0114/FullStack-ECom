import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import cartService from 'services/cartService';
import orderService from 'services/orderService';
import productService from 'services/productService';
import { Button } from 'app/components/ui/button';
import { Input } from 'app/components/ui/input';
import { Label } from 'app/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from 'app/components/ui/card';
import { toast } from 'sonner';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [shippingDetails, setShippingDetails] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const items = await cartService.getCart();
      if (items.length === 0) {
        navigate('/cart');
        return;
      }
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
      navigate('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e, section) => {
    const { name, value } = e.target;
    if (section === 'shipping') {
      setShippingDetails(prev => ({ ...prev, [name]: value }));
    } else {
      setPaymentDetails(prev => ({ ...prev, [name]: value }));
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setPlacingOrder(true);

    try {
      const subtotal = calculateTotal();
      const tax = subtotal * 0.1;
      const totalAmount = subtotal + tax;

      const orderData = {
        total_amount: totalAmount,
        status: 'pending',
        items: cartItems.map(item => ({
          product_id: item.productId,
          quantity: item.quantity,
          price: products[item.productId]?.price || 0
        }))
      };

      const order = await orderService.createOrder(orderData);

      await orderService.processPayment(order.id, paymentDetails);

      await cartService.clearCart();
      window.dispatchEvent(new Event('cartUpdated'));

      toast.success('Order placed successfully!');
      navigate('/account'); // Navigate to orders page
    } catch (error) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) return <div className="checkout-container">Loading checkpoint...</div>;

  const subtotal = calculateTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="checkout-grid">
        {}
        <div className="checkout-form-section">
          {}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" /> Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="form-group">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street" name="street"
                  value={shippingDetails.street}
                  onChange={(e) => handleInputChange(e, 'shipping')}
                  required
                  placeholder="123 Main St"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city" name="city"
                    value={shippingDetails.city}
                    onChange={(e) => handleInputChange(e, 'shipping')}
                    required
                  />
                </div>
                <div className="form-group">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state" name="state"
                    value={shippingDetails.state}
                    onChange={(e) => handleInputChange(e, 'shipping')}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <Label htmlFor="zipCode">Zip Code</Label>
                  <Input
                    id="zipCode" name="zipCode"
                    value={shippingDetails.zipCode}
                    onChange={(e) => handleInputChange(e, 'shipping')}
                    required
                  />
                </div>
                <div className="form-group">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country" name="country"
                    value={shippingDetails.country}
                    onChange={(e) => handleInputChange(e, 'shipping')}
                    required
                    defaultValue="USA"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="form-group">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber" name="cardNumber"
                  placeholder="0000 0000 0000 0000"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry" name="expiry"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div className="form-group">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input
                    id="cvc" name="cvc"
                    placeholder="123"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                <ShieldCheck className="h-4 w-4" />
                Payments are secure and encrypted
              </div>
            </CardContent>
          </Card>
        </div>

        {}
        <div className="checkout-summary">
          <Card className="checkout-summary-card">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="summary-items-list">
                {cartItems.map(item => {
                  const product = products[item.productId];
                  if (!product) return null;
                  return (
                    <div key={item.productId} className="summary-item">
                      <span className="summary-item-name">
                        {item.quantity}x {product.name}
                      </span>
                      <span className="summary-item-price">
                        ${(product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="checkout-total-row">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                className="place-order-btn"
                size="lg"
                disabled={placingOrder}
              >
                {placingOrder ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
