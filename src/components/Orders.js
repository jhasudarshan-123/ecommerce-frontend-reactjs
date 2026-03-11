import React, { useState, useEffect } from 'react';
import authService from '../services/authService';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      // Mock orders data - in real app, this would come from API
      const mockOrders = [
        {
          id: 1,
          orderDate: '2026-03-11',
          totalAmount: 1499.99,
          status: 'PENDING',
          items: [
            {
              productName: 'Laptop Ultra',
              quantity: 1,
              price: 1499.99
            }
          ]
        },
        {
          id: 2,
          orderDate: '2026-03-10',
          totalAmount: 999.99,
          status: 'COMPLETED',
          items: [
            {
              productName: 'Smartphone Pro',
              quantity: 1,
              price: 999.99
            }
          ]
        }
      ];
      setOrders(mockOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
      alert('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return '#ffc107';
      case 'PROCESSING':
        return '#0dcaf0';
      case 'SHIPPED':
        return '#17a2b8';
      case 'DELIVERED':
        return '#28a745';
      case 'COMPLETED':
        return '#28a745';
      case 'CANCELLED':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return <div>Loading orders...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>My Orders</h2>
      
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>You haven't placed any orders yet.</p>
          <p>Browse our products and place your first order!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {orders.map(order => (
            <div key={order.id} style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '1rem' 
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '1rem' 
              }}>
                <div>
                  <h4>Order #{order.id}</h4>
                  <p>Date: {new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    backgroundColor: getStatusColor(order.status), 
                    color: 'white', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '4px', 
                    fontSize: '0.875rem' 
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                {order.items.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '0.5rem' 
                  }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 'bold' }}>{item.productName}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ${item.price}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                fontWeight: 'bold' 
              }}>
                <span>Total Amount:</span>
                <span style={{ fontSize: '1.25rem', color: '#007bff' }}>
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
