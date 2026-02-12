import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from 'contexts/AuthContext';
import { ProtectedRoute, PublicRoute } from 'app/components/ProtectedRoute';
import { Navbar, Footer } from 'app/components/Layout';

import cartService from 'services/cartService';
import { Toaster } from 'app/components/ui/sonner';
import './App.css';

import HomePage from 'app/pages/HomePage';
import ProductsPage from 'app/pages/ProductsPage';
import ProductDetailPage from 'app/pages/ProductDetailPage';
import CartPage from 'app/pages/CartPage';
import CheckoutPage from 'app/pages/CheckoutPage';
import OrdersPage from 'app/pages/OrdersPage';
import AccountPage from 'app/pages/AccountPage';
import LoginPage from 'app/pages/LoginPage';
import RegisterPage from 'app/pages/RegisterPage';
import AdminDashboard from 'app/pages/admin/AdminDashboard';
import AdminProducts from 'app/pages/admin/AdminProducts';
import AdminOrders from 'app/pages/admin/AdminOrders';
import SellerDashboard from 'app/pages/seller/SellerDashboard';
import SellerProducts from 'app/pages/seller/SellerProducts';
import SellerOrders from 'app/pages/seller/SellerOrders';

const AppContent = () => {
    const { isAuthenticated, isAdmin, isSeller, isConsumer } = useAuth();
    const [cartItemCount, setCartItemCount] = useState(0);

    useEffect(() => {
        const updateCartCount = async () => {
            try {
                const cart = await cartService.getCart();
                const count = cart.reduce((sum, item) => sum + item.quantity, 0);
                setCartItemCount(count);
            } catch (error) {
                console.error('Failed to load cart:', error);
            }
        };

        if (isAuthenticated()) {
            updateCartCount();
        }

        window.addEventListener('cartUpdated', updateCartCount);
        return () => window.removeEventListener('cartUpdated', updateCartCount);
    }, [isAuthenticated]);

    return (
        <div className="app-container">
            <Navbar cartItemCount={cartItemCount} />

            <main className="main-content">
                <Routes>
                    {}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:id" element={<ProductDetailPage />} />

                    <Route
                        path="/login"
                        element={
                            <PublicRoute restrictedForAuth>
                                <LoginPage />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="/register"
                        element={
                            <PublicRoute restrictedForAuth>
                                <RegisterPage />
                            </PublicRoute>
                        }
                    />

                    {}
                    <Route
                        path="/cart"
                        element={
                            <ProtectedRoute>
                                <CartPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/checkout"
                        element={
                            <ProtectedRoute>
                                <CheckoutPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/orders"
                        element={
                            <ProtectedRoute>
                                <OrdersPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/account"
                        element={
                            <ProtectedRoute>
                                <AccountPage />
                            </ProtectedRoute>
                        }
                    />

                    {}
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/products"
                        element={
                            <ProtectedRoute adminOnly>
                                <AdminProducts />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/orders"
                        element={
                            <ProtectedRoute adminOnly>
                                <AdminOrders />
                            </ProtectedRoute>
                        }
                    />

                    {}
                    <Route
                        path="/seller"
                        element={
                            <ProtectedRoute sellerOnly>
                                <SellerDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/seller/products"
                        element={
                            <ProtectedRoute sellerOnly>
                                <SellerProducts />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/seller/orders"
                        element={
                            <ProtectedRoute sellerOnly>
                                <SellerOrders />
                            </ProtectedRoute>
                        }
                    />

                    {}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>

            <Footer />

            {}


            <Toaster />
        </div>
    );
};

export default function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}
