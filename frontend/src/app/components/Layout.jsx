import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import { ShoppingCart, User, LogOut, Package, LayoutDashboard, Store, Menu, X } from 'lucide-react';
import { Button } from 'app/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'app/components/ui/dropdown-menu';
import './Layout.css';

export const Navbar = ({ cartItemCount = 0 }) => {
  const { user, logout, isAuthenticated, isAdmin, isSeller, isConsumer } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          {}
          <Link to="/" className="navbar-logo">
            <Package className="logo-icon" />
            <span className="logo-text">E-Commerce</span>
          </Link>

          {}
          <div className="navbar-desktop">
            {!isAdmin() && !isSeller() && (
              <>
                <Link to="/">
                  <Button variant="ghost">Home</Button>
                </Link>
                <Link to="/products">
                  <Button variant="ghost">Products</Button>
                </Link>
              </>
            )}

            {isAuthenticated() ? (
              <>
                {isAdmin() ? (
                  <Link to="/admin">
                    <Button variant="ghost" className="nav-link-btn">
                      <LayoutDashboard className="nav-icon" />
                      Admin Dashboard
                    </Button>
                  </Link>
                ) : isSeller() ? (
                  <Link to="/seller">
                    <Button variant="ghost" className="nav-link-btn">
                      <Store className="nav-icon" />
                      Seller Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/cart" className="cart-link-container">
                      <Button variant="ghost">
                        <ShoppingCart className="cart-icon" />
                        {cartItemCount > 0 && (
                          <span className="cart-badge">
                            {cartItemCount}
                          </span>
                        )}
                      </Button>
                    </Link>
                  </>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost">
                      <User className="user-icon" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="user-menu-header">
                      <p className="user-name">{user?.firstName} {user?.lastName}</p>
                      <p className="user-email">{user?.email}</p>
                      <p className="user-role">{user?.role}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/account')}>
                      My Account
                    </DropdownMenuItem>
                    {isConsumer() && (
                      <DropdownMenuItem onClick={() => navigate('/orders')}>
                        My Orders
                      </DropdownMenuItem>
                    )}
                    {isSeller() && (
                      <>
                        <DropdownMenuItem onClick={() => navigate('/seller/products')}>
                          My Products
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate('/seller/orders')}>
                          My Orders
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="nav-icon" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {}
      {mobileMenuOpen && (
        <div className="mobile-nav">
          <div className="mobile-nav-content">
            {!isAdmin() && !isSeller() && (
              <>
                <Link to="/" className="mobile-nav-link">
                  <Button variant="ghost" className="mobile-nav-btn">
                    Home
                  </Button>
                </Link>
                <Link to="/products" className="mobile-nav-link">
                  <Button variant="ghost" className="mobile-nav-btn">
                    Products
                  </Button>
                </Link>
              </>
            )}

            {isAuthenticated() ? (
              <>
                {isAdmin() ? (
                  <Link to="/admin" className="mobile-nav-link">
                    <Button variant="ghost" className="mobile-nav-btn">
                      <LayoutDashboard className="nav-icon" />
                      Admin Dashboard
                    </Button>
                  </Link>
                ) : isSeller() ? (
                  <>
                    <Link to="/seller" className="mobile-nav-link">
                      <Button variant="ghost" className="mobile-nav-btn">
                        <Store className="nav-icon" />
                        Seller Dashboard
                      </Button>
                    </Link>
                    <Link to="/seller/products" className="mobile-nav-link">
                      <Button variant="ghost" className="mobile-nav-btn">
                        My Products
                      </Button>
                    </Link>
                    <Link to="/seller/orders" className="mobile-nav-link">
                      <Button variant="ghost" className="mobile-nav-btn">
                        My Orders
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/cart" className="mobile-nav-link">
                      <Button variant="ghost" className="mobile-nav-btn">
                        <ShoppingCart className="nav-icon" />
                        Cart ({cartItemCount})
                      </Button>
                    </Link>
                    <Link to="/orders" className="mobile-nav-link">
                      <Button variant="ghost" className="mobile-nav-btn">
                        My Orders
                      </Button>
                    </Link>
                  </>
                )}
                <Link to="/account" className="mobile-nav-link">
                  <Button variant="ghost" className="mobile-nav-btn">
                    My Account
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  className="mobile-nav-btn"
                  onClick={handleLogout}
                >
                  <LogOut className="nav-icon" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-nav-link">
                  <Button variant="ghost" className="mobile-nav-btn">
                    Login
                  </Button>
                </Link>
                <Link to="/register" className="mobile-nav-link">
                  <Button className="w-full">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <Package className="footer-logo" />
              <span className="font-bold text-xl">E-Commerce</span>
            </div>
            <p className="footer-desc">
              Your one-stop shop for quality products and exceptional service.
            </p>
          </div>

          <div>
            <h3 className="footer-section-title">Shop</h3>
            <ul className="footer-links">
              <li><Link to="/products" className="footer-link">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="footer-link">Electronics</Link></li>
              <li><Link to="/products?category=Accessories" className="footer-link">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-section-title">For Sellers</h3>
            <ul className="footer-links">
              <li><Link to="/register" className="footer-link">Start Selling</Link></li>
              <li><a href="#" className="footer-link">Seller Guide</a></li>
              <li><a href="#" className="footer-link">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-section-title">Connect</h3>
            <p className="footer-desc mb-4">
              Stay updated with our latest products and offers.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link">Facebook</a>
              <a href="#" className="footer-social-link">Twitter</a>
              <a href="#" className="footer-social-link">Instagram</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 E-Commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

