import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productService from 'services/productService';
import orderService from 'services/orderService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'app/components/ui/card';
import { Package, ShoppingBag, Users, TrendingUp } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    productsCount: 0,
    ordersCount: 0,
    customersCount: 0,
    revenue: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const products = await productService.getProducts();

        const orders = await orderService.getOrders();

        const totalRevenue = orders.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0);

        setStats({
          productsCount: products.length,
          ordersCount: orders.length,
          customersCount: 3, // Mock based on seeded data (Admin, Seller, Consumer)
          revenue: totalRevenue
        });
      } catch (error) {
        console.error('Failed to load admin stats', error);
      }
    };

    loadStats();
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.productsCount,
      icon: Package,
      description: 'Active across all sellers',
      color: 'bg-blue-500',
    },
    {
      title: 'Total Orders',
      value: stats.ordersCount,
      icon: ShoppingBag,
      description: 'Platform-wide orders',
      color: 'bg-green-500',
    },
    {
      title: 'Total Users',
      value: stats.customersCount,
      icon: Users,
      description: 'Registered accounts',
      color: 'bg-purple-500',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.revenue.toLocaleString()}`,
      icon: TrendingUp,
      description: 'Gross platform revenue',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="admin-dashboard-container">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {}
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`${stat.color} p-2 rounded-lg`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {}
      <div className="actions-grid">
        <Card>
          <CardHeader>
            <CardTitle>Product Management</CardTitle>
            <CardDescription>Manage your product catalog</CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              to="/admin/products"
              className="action-card-link"
            >
              Go to Products →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Management</CardTitle>
            <CardDescription>View and process orders</CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              to="/admin/orders"
              className="action-card-link"
            >
              Go to Orders →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
