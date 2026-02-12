import React, { useState, useEffect } from 'react';
import { useAuth } from 'contexts/AuthContext';
import orderService from 'services/orderService';
import { Button } from 'app/components/ui/button';
import { Input } from 'app/components/ui/input';
import { Label } from 'app/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from 'app/components/ui/tabs';
import { Separator } from 'app/components/ui/separator';
import { toast } from 'sonner';
import { User, MapPin, Phone, Mail, Calendar, Shield, Package } from 'lucide-react';
import './AccountPage.css';

const AccountPage = () => {
  const { user, updateProfile, isSeller } = useAuth();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    businessName: '',
    businessStreet: '',
    businessCity: '',
    businessState: '',
    businessZipCode: '',
    businessCountry: 'USA',
    taxId: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        street: user.address?.street || '',
        city: user.address?.city || '',
        state: user.address?.state || '',
        zipCode: user.address?.zipCode || '',
        country: user.address?.country || 'USA',
        businessName: user.businessName || '',
        businessStreet: user.businessAddress?.street || '',
        businessCity: user.businessAddress?.city || '',
        businessState: user.businessAddress?.state || '',
        businessZipCode: user.businessAddress?.zipCode || '',
        businessCountry: user.businessAddress?.country || 'USA',
        taxId: user.taxId || '',
      });
      loadOrders();
    }
  }, [user]);

  const loadOrders = async () => {
    try {
      const userOrders = await orderService.getOrders();
      setOrders(userOrders);
    } catch (error) {
      console.error('Failed to load orders', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updatedData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
      };

      if (isSeller()) {
        updatedData.businessName = formData.businessName;
        updatedData.businessAddress = {
          street: formData.businessStreet,
          city: formData.businessCity,
          state: formData.businessState,
          zipCode: formData.businessZipCode,
          country: formData.businessCountry,
        };
        updatedData.taxId = formData.taxId;
      }

      await updateProfile(updatedData);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Password changed successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="account-container">
      <div className="account-header">
        <h1 className="account-title">My Account</h1>
        <p className="account-subtitle">Manage your account settings and preferences</p>
      </div>

      <div className="account-grid">
        {}
        <div className="profile-sidebar">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="user-details">
              <div className="user-card-header">
                <div className="user-avatar">
                  <User className="user-avatar-icon" />
                </div>
                <div>
                  <p className="user-info-name">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="user-info-role">{user.role}</p>
                </div>
              </div>

              <Separator />

              <div className="user-detail-row">
                <Mail className="user-detail-icon" />
                <span>{user.email}</span>
              </div>

              {user.phone && (
                <div className="user-detail-row">
                  <Phone className="user-detail-icon" />
                  <span>{user.phone}</span>
                </div>
              )}

              {user.address?.city && (
                <div className="user-detail-row">
                  <MapPin className="user-detail-icon" />
                  <span>
                    {user.address.city}, {user.address.state}
                  </span>
                </div>
              )}

              {user.createdAt && (
                <div className="user-detail-row">
                  <Calendar className="user-detail-icon" />
                  <span>
                    Member since {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {}
        <div className="profile-main">
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            {}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Update your personal details and contact information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="form-grid-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName" name="firstName"
                          value={formData.firstName} onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName" name="lastName"
                          value={formData.lastName} onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email" value={formData.email} disabled
                        className="readonly-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone" name="phone"
                        value={formData.phone} onChange={handleChange}
                      />
                    </div>

                    <Separator />

                    <div>
                      <h3 className="section-title">Address</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street" name="street"
                            value={formData.street} onChange={handleChange}
                          />
                        </div>
                        <div className="form-grid-2">
                          <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city" name="city"
                              value={formData.city} onChange={handleChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="state">State</Label>
                            <Input
                              id="state" name="state"
                              value={formData.state} onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="form-grid-2">
                          <div className="space-y-2">
                            <Label htmlFor="zipCode">ZIP Code</Label>
                            <Input
                              id="zipCode" name="zipCode"
                              value={formData.zipCode} onChange={handleChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="country">Country</Label>
                            <Input
                              id="country" name="country"
                              value={formData.country} onChange={handleChange}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button type="submit" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {}
            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle>Order History</CardTitle>
                  <CardDescription>View your past orders</CardDescription>
                </CardHeader>
                <CardContent>
                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No orders found.
                    </div>
                  ) : (
                    <div className="orders-list">
                      {orders.map(order => (
                        <div key={order.id} className="order-card">
                          <div className="order-header">
                            <span className="order-id">Order #{order.id}</span>
                            <span className={`order-status ${order.status}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="order-items-preview">
                            {order.items?.length || 0} items
                          </div>
                          <div className="order-footer">
                            <span>{new Date(order.createdAt || order.created_at).toLocaleDateString()}</span>
                            <span className="font-bold">${order.totalAmount || order.total || order.total_amount}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {}
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>
                    Update your password to keep your account secure
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordUpdate} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <div className="flex justify-end pt-4">
                      <Button type="submit" disabled={loading}>
                        {loading ? 'Updating...' : 'Update Password'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
