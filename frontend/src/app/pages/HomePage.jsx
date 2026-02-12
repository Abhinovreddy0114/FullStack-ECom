import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productService from 'services/productService';
import { Button } from 'app/components/ui/button';
import { Card, CardContent, CardFooter } from 'app/components/ui/card';
import { Star, ShoppingCart, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import cartService from 'services/cartService';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data.slice(0, 6)); // Show only 6 products on home
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await cartService.addToCart(productId, 1);
      toast.success('Added to cart!');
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

  return (
    <div>
      {}
      <section className="hero-section">
        <div className="section-container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to E-Commerce</h1>
            <p className="hero-subtitle">
              Discover amazing products at unbeatable prices
            </p>
            <Link to="/products">
              <Button size="lg" variant="secondary">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {}
      <section className="featured-section">
        <div className="section-container">
          <div className="featured-header">
            <h2 className="featured-title">Featured Products</h2>
            <Link to="/products">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <Card key={product.id} className="product-card">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                </Link>
                <CardContent className="product-content">
                  <Link to={`/products/${product.id}`}>
                    <h3 className="product-title">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="product-desc">
                    {product.description}
                  </p>
                  <div className="product-rating">
                    <Star className="star-icon" />
                    <span className="rating-text">{product.rating}</span>
                    <span className="reviews-text">({product.reviews} reviews)</span>
                  </div>
                  <p className="product-price">${product.price}</p>
                </CardContent>
                <CardFooter className="product-footer">
                  <Button
                    className="w-full"
                    onClick={() => handleAddToCart(product.id)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {}
      <section className="features-section">
        <div className="section-container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <ShoppingCart className="feature-icon" />
              </div>
              <h3 className="feature-title">Free Shipping</h3>
              <p className="feature-desc">On orders over $50</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Star className="feature-icon" />
              </div>
              <h3 className="feature-title">Quality Products</h3>
              <p className="feature-desc">Guaranteed satisfaction</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <ArrowRight className="feature-icon" />
              </div>
              <h3 className="feature-title">Fast Delivery</h3>
              <p className="feature-desc">3-5 business days</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
