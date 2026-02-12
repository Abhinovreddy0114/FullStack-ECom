import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import { Button } from 'app/components/ui/button';
import { Input } from 'app/components/ui/input';
import { Label } from 'app/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'app/components/ui/card';
import { toast } from 'sonner';
import { Package, ShoppingBag, Store } from 'lucide-react';
import './RegisterPage.css';

const RegisterPage = () => {
  const [step, setStep] = useState(1); // Step 1: Role selection, Step 2: Details
  const [role, setRole] = useState('consumer');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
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
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role,
      };

      if (role === 'seller') {
        userData.businessName = formData.businessName;
        userData.businessAddress = {
          street: formData.businessStreet,
          city: formData.businessCity,
          state: formData.businessState,
          zipCode: formData.businessZipCode,
          country: formData.businessCountry,
        };
        userData.taxId = formData.taxId;
      } else {
        userData.address = {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        };
      }

      await register(userData);
      toast.success('Registration successful!');

      if (role === 'seller') {
        navigate('/seller');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error(error.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 1) {
    return (
      <div className="register-container">
        <Card className="register-card">
          <CardHeader className="space-y-1">
            <div className="register-header-icon">
              <Package className="icon-lg icon-blue" />
            </div>
            <CardTitle className="register-title">Join E-Commerce</CardTitle>
            <CardDescription className="register-description">
              Choose how you want to use our platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="role-selection-grid">
              {}
              <button
                onClick={() => handleRoleSelection('consumer')}
                className="role-card-btn consumer"
              >
                <div className="role-content">
                  <div className="role-icon-wrapper blue">
                    <ShoppingBag className="role-icon icon-blue" />
                  </div>
                  <div>
                    <h3 className="role-title">I want to Shop</h3>
                    <p className="role-desc">
                      Browse and purchase products from our marketplace
                    </p>
                  </div>
                  <ul className="role-benefits-list">
                    <li>✓ Access to all products</li>
                    <li>✓ Secure checkout</li>
                    <li>✓ Order tracking</li>
                    <li>✓ Customer support</li>
                  </ul>
                </div>
              </button>

              {}
              <button
                onClick={() => handleRoleSelection('seller')}
                className="role-card-btn seller"
              >
                <div className="role-content">
                  <div className="role-icon-wrapper green">
                    <Store className="role-icon icon-green" />
                  </div>
                  <div>
                    <h3 className="role-title">I want to Sell</h3>
                    <p className="role-desc">
                      Start selling your products to thousands of customers
                    </p>
                  </div>
                  <ul className="role-benefits-list">
                    <li>✓ Product management</li>
                    <li>✓ Inventory tracking</li>
                    <li>✓ Sales analytics</li>
                    <li>✓ Order management</li>
                  </ul>
                </div>
              </button>
            </div>

            <div className="register-footer">
              <span className="text-gray-600">Already have an account? </span>
              <Link to="/login" className="register-link">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="register-container">
      <Card className="register-card">
        <CardHeader className="space-y-1">
          <div className="register-header-icon">
            {role === 'seller' ? (
              <Store className="icon-lg icon-green" />
            ) : (
              <ShoppingBag className="icon-lg icon-blue" />
            )}
          </div>
          <CardTitle className="register-title">
            Create {role === 'seller' ? 'Seller' : 'Consumer'} Account
          </CardTitle>
          <CardDescription className="register-description">
            Enter your information to get started
          </CardDescription>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStep(1)}
            className="change-account-btn"
          >
            ← Change account type
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="register-form">
            {}
            <div className="form-grid-2">
              <div className="form-group-space-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group-space-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group-space-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-space-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 234-567-8900"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {}
            {role === 'seller' && (
              <>
                <div className="form-group-space-2">
                  <Label htmlFor="businessName">Business Name *</Label>
                  <Input
                    id="businessName"
                    name="businessName"
                    placeholder="Your Business Name"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group-space-2">
                  <Label htmlFor="taxId">Tax ID / EIN</Label>
                  <Input
                    id="taxId"
                    name="taxId"
                    placeholder="XX-XXXXXXX"
                    value={formData.taxId}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group-space-2">
                  <Label>Business Address</Label>
                  <Input
                    name="businessStreet"
                    placeholder="Street Address"
                    value={formData.businessStreet}
                    onChange={handleChange}
                    className="address-group"
                  />
                  <div className="address-row">
                    <Input
                      name="businessCity"
                      placeholder="City"
                      value={formData.businessCity}
                      onChange={handleChange}
                    />
                    <Input
                      name="businessState"
                      placeholder="State"
                      value={formData.businessState}
                      onChange={handleChange}
                    />
                  </div>
                  <Input
                    name="businessZipCode"
                    placeholder="ZIP Code"
                    value={formData.businessZipCode}
                    onChange={handleChange}
                    className="address-zip"
                  />
                </div>
              </>
            )}

            {}
            {role === 'consumer' && (
              <div className="form-group-space-2">
                <Label>Shipping Address (Optional)</Label>
                <Input
                  name="street"
                  placeholder="Street Address"
                  value={formData.street}
                  onChange={handleChange}
                  className="address-group"
                />
                <div className="address-row">
                  <Input
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                  />
                  <Input
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>
                <Input
                  name="zipCode"
                  placeholder="ZIP Code"
                  value={formData.zipCode}
                  onChange={handleChange}
                  className="address-zip"
                />
              </div>
            )}

            <div className="form-group-space-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-space-2">
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          <div className="register-footer">
            <span className="text-gray-600">Already have an account? </span>
            <Link to="/login" className="register-link">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
