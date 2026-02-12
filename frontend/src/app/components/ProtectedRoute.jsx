import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';

export const ProtectedRoute = ({ children, adminOnly = false, sellerOnly = false }) => {
  const { isAuthenticated, isAdmin, isSeller, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin()) {
    return <Navigate to="/" replace />;
  }

  if (sellerOnly && !isSeller()) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export const PublicRoute = ({ children, restrictedForAuth = false }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (restrictedForAuth && isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return children;
};
