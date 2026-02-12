import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import productService from 'services/productService';
import cartService from 'services/cartService';
import { Button } from 'app/components/ui/button';
import { Star, ShoppingCart, ArrowLeft, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const allProducts = await productService.getProducts();
      const found = allProducts.find(p => p.id === parseInt(id));

      if (found) {
        setProduct(found);
      } else {
        toast.error('Product not found');
        navigate('/products');
      }
    } catch (error) {
      toast.error('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= (product?.stock || 10)) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = async () => {
    try {
      await cartService.addToCart(product.id, quantity);
      toast.success(`Added ${quantity} ${product.name} to cart!`);
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="product-detail-container">
      <Link to="/products" className="back-link">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Products
      </Link>

      <div className="product-detail-grid">
        {}
        <div className="product-image-wrapper">
          <img
            src={product.image}
            alt={product.name}
            className="product-detail-image"
          />
        </div>

        {}
        <div className="product-info-wrapper">
          <div className="product-detail-header">
            <h1 className="product-detail-title">{product.name}</h1>
            <div className="product-detail-sub">
              <span className="product-detail-price">${product.price}</span>
              <div className="product-detail-rating">
                <Star className="star-icon" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <div className="description-section">
            <h3 className="section-title">Description</h3>
            <p className="product-description-text">
              {product.description}
            </p>
          </div>

          <div className="product-actions">
            <div className="stock-status">
              Availability: <span className="stock-in">In Stock</span>
            </div>

            <div className="action-buttons">
              <div className="quantity-control">
                <button
                  className="qty-btn"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="qty-display">
                  {quantity}
                </div>
                <button
                  className="qty-btn"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="add-to-cart-btn"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
