import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Dashboard from './components/Dashboard';
import authService from './services/authService';

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = authService.getToken();
    if (token) {
      try {
        // For now, just set the token as user
        setUser({ token }); // Simplified for demo
      } catch (error) {
        console.error('Invalid token:', error);
        authService.logout();
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <Router>
      <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <nav style={{ 
          backgroundColor: '#333', 
          padding: '1rem', 
          marginBottom: '2rem', 
          borderRadius: '8px' 
        }}>
          <Link 
            to="/" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              marginRight: '1rem', 
              padding: '0.5rem 1rem' 
            }}
          >
            Dashboard
          </Link>
          <Link 
            to="/products" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              marginRight: '1rem', 
              padding: '0.5rem 1rem' 
            }}
          >
            Products
          </Link>
          <Link 
            to="/cart" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              marginRight: '1rem', 
              padding: '0.5rem 1rem' 
            }}
          >
            Cart
          </Link>
          <Link 
            to="/orders" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              marginRight: '1rem', 
              padding: '0.5rem 1rem' 
            }}
          >
            Orders
          </Link>
          {user ? (
            <>
              <span style={{ color: 'white', marginRight: '1rem' }}>
                Welcome, {user?.firstName || 'User'}!
              </span>
              <button 
                onClick={handleLogout}
                style={{ 
                  backgroundColor: '#dc3545', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '4px', 
                  cursor: 'pointer' 
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  padding: '0.5rem 1rem' 
                }}
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  padding: '0.5rem 1rem' 
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
