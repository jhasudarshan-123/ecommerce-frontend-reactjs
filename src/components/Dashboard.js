import React, { useState, useEffect } from 'react';
import authService from '../services/authService';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0
  });

  useEffect(() => {
    const token = authService.getToken();
    if (token) {
      try {
        // Parse JWT token to get user info (simplified for demo)
        const userInfo = { 
          firstName: 'Demo User', 
          lastName: 'Name', 
          email: 'demo@example.com',
          role: 'CUSTOMER'
        };
        setUser(userInfo);
      } catch (error) {
        console.error('Invalid token:', error);
        authService.logout();
      }
    }
  }, []);

  // Mock stats - in real app, these would come from API
  useEffect(() => {
    setStats({
      totalProducts: 2,
      totalOrders: 0,
      totalUsers: 2
    });
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Dashboard</h2>
      {user ? (
        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '2rem', 
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          <h3>Welcome, {user.firstName}!</h3>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Please log in to view your dashboard</p>
        </div>
      )}
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1rem' 
      }}>
        <div style={{ 
          backgroundColor: '#007bff', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          textAlign: 'center' 
        }}>
          <h4>{stats.totalProducts}</h4>
          <p>Total Products</p>
        </div>
        
        <div style={{ 
          backgroundColor: '#28a745', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          textAlign: 'center' 
        }}>
          <h4>{stats.totalOrders}</h4>
          <p>Total Orders</p>
        </div>
        
        <div style={{ 
          backgroundColor: '#17a2b8', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          textAlign: 'center' 
        }}>
          <h4>{stats.totalUsers}</h4>
          <p>Total Users</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
