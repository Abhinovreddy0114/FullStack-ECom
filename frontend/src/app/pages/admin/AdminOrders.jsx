import React, { useState, useEffect } from 'react';
import orderService from 'services/orderService';
import { Button } from 'app/components/ui/button';
import { Card } from 'app/components/ui/card';
import { Eye } from 'lucide-react';
import { toast } from 'sonner';
import 'app/pages/seller/SellerOrders.css';
import 'app/pages/seller/SellerProducts.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await orderService.updateOrderStatus(id, status);
      toast.success(`Order #${id} marked as ${status}`);
      loadOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="seller-orders-container"> {}
      <div className="page-header">
        <h1 className="page-title">All Orders (Admin)</h1>
      </div>

      <Card className="products-table-card">
        <div className="products-table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">Loading orders...</td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">No orders found.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium">#{order.id}</td>
                    <td>{new Date(order.createdAt || order.created_at).toLocaleDateString()}</td>
                    <td>{order.items?.length || 0} items</td>
                    <td className="font-medium">${order.total || order.total_amount}</td>
                    <td>
                      <span className={`status-badge ${order.status === 'delivered' ? 'status-active' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                        }`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        {order.status !== 'delivered' && (
                          <Button variant="outline" size="sm" onClick={() => handleStatusUpdate(order.id, 'delivered')}>
                            Mark Delivered
                          </Button>
                        )}
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminOrders;
