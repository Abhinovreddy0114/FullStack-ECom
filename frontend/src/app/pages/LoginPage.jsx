import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import { Button } from 'app/components/ui/button';
import { Input } from 'app/components/ui/input';
import { Label } from 'app/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'app/components/ui/card';
import { toast } from 'sonner';
import { Package } from 'lucide-react';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Login successful!');
      navigate('/');
    } catch (error) {
      toast.error(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role) => {
    let demoCredentials;
    if (role === 'admin') {
      demoCredentials = { email: 'admin@example.com', password: 'admin123' };
    } else if (role === 'seller') {
      demoCredentials = { email: 'seller@example.com', password: 'seller123' };
    } else {
      demoCredentials = { email: 'consumer@example.com', password: 'consumer123' };
    }

    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);

    setLoading(true);
    try {
      const user = await login(demoCredentials.email, demoCredentials.password);
      toast.success(`Logged in as ${role}!`);

      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'seller') {
        navigate('/seller');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <CardHeader className="space-y-1">
          <div className="login-header-logo">
            <Package className="login-icon" />
          </div>
          <CardTitle className="login-title">Sign in to E-Commerce</CardTitle>
          <CardDescription className="login-description">
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="login-submit-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="divider-container">
            <div className="divider-relative">
              <div className="divider-line-wrapper">
                <div className="divider-line"></div>
              </div>
              <div className="divider-text-wrapper">
                <span className="divider-text">Or try demo accounts</span>
              </div>
            </div>

            <div className="demo-accounts-grid">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleDemoLogin('consumer')}
                disabled={loading}
              >
                Consumer
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleDemoLogin('seller')}
                disabled={loading}
              >
                Seller
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleDemoLogin('admin')}
                disabled={loading}
              >
                Admin
              </Button>
            </div>
          </div>

          <div className="login-footer">
            <span className="login-footer-text">Don't have an account? </span>
            <Link to="/register" className="login-link">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
