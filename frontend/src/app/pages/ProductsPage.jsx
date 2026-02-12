import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productService from 'services/productService';
import { Button } from 'app/components/ui/button';
import { Card, CardContent, CardFooter } from 'app/components/ui/card';
import { Star, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import cartService from 'services/cartService';
import './ProductsPage.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data);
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
      <div className="products-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="products-page-container">
      <div className="products-header">
        <h1 className="products-title">All Products</h1>
        {}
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
                <h3 className="product-card-title">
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

        {products.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
