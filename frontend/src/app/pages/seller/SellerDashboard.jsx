import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import productService from 'services/productService';
import orderService from 'services/orderService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'app/components/ui/card';
import { Button } from 'app/components/ui/button';
import { Package, ShoppingBag, DollarSign, TrendingUp, Eye, Plus } from 'lucide-react';
import './SellerDashboard.css';

const SellerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    productsCount: 0,
    salesCount: 0,
    revenue: 0,
    views: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const products = await productService.getProducts(); // This should be filtered by seller in backend ideally

      const orders = await orderService.getOrders();

      setStats({
        productsCount: products.length || 0,
        salesCount: orders.length || 0, // Mock: orders count as sales
        revenue: orders.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0),
        views: 1250, // Mock views
      });

      setRecentOrders(orders.slice(0, 5));
    } catch (error) {
      console.error('Failed to load dashboard data', error);
    }
  };

  const statCards = [
    {
      title: 'My Products',
      value: stats.productsCount,
      icon: Package,
      description: 'Active listings',
      color: 'bg-blue-500',
    },
    {
      title: 'Total Sales',
      value: stats.salesCount,
      icon: ShoppingBag,
      description: 'Orders received',
      color: 'bg-green-500',
    },
    {
      title: 'Revenue',
      value: `$${stats.revenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'Total earnings',
      color: 'bg-purple-500',
    },
    {
      title: 'Product Views',
      value: stats.views.toLocaleString(),
      icon: Eye,
      description: 'Total views',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="dashboard-container">
      {}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Seller Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome back, {user?.businessName || user?.firstName}!
        </p>
      </div>

      {}
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="stat-card-header">
              <CardTitle className="stat-title">
                {stat.title}
              </CardTitle>
              <div className={`stat-icon-wrapper ${stat.color}`}>
                <stat.icon className="stat-icon" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="stat-value">{stat.value}</div>
              <p className="stat-description">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {}
      <div className="dashboard-main-grid">
        {}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your store efficiently</CardDescription>
          </CardHeader>
          <CardContent className="quick-actions-list">
            <Link to="/seller/products/new">
              <Button className="w-full justify-start" variant="outline">
                <div className="action-btn-content">
                  <Plus className="action-icon" />
                  Add New Product
                </div>
              </Button>
            </Link>
            <Link to="/seller/products">
              <Button className="w-full justify-start" variant="outline">
                <div className="action-btn-content">
                  <Package className="action-icon" />
                  Manage Products
                </div>
              </Button>
            </Link>
            <Link to="/seller/orders">
              <Button className="w-full justify-start" variant="outline">
                <div className="action-btn-content">
                  <ShoppingBag className="action-icon" />
                  View Orders
                </div>
              </Button>
            </Link>
            <Link to="/seller/analytics">
              <Button className="w-full justify-start" variant="outline">
                <div className="action-btn-content">
                  <TrendingUp className="action-icon" />
                  Sales Analytics
                </div>
              </Button>
            </Link>
          </CardContent>
        </Card>

        {}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders for your products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="recent-orders-list">
              {recentOrders.length === 0 ? (
                <p className="text-gray-500 text-sm">No orders yet.</p>
              ) : (
                recentOrders.map((order, index) => (
                  <div key={order.id || index} className="recent-order-item">
                    <div className="order-info">
                      <p className="order-info-id">Order #{order.id}</p>
                      <p className="order-info-meta">
                        {order.items?.length || 1} items • ${order.total || order.total_amount}
                      </p>
                    </div>
                    <span className="order-status-badge">
                      {order.status || 'Pending'}
                    </span>
                  </div>
                ))
              )}
            </div>
            <Link to="/seller/orders">
              <Button variant="link" className="view-all-link">
                View All Orders →
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {}
      <Card className="chart-card">
        <CardHeader>
          <CardTitle>Sales Performance</CardTitle>
          <CardDescription>Your sales over the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="chart-placeholder">
            <p>Sales chart will be displayed here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerDashboard;
