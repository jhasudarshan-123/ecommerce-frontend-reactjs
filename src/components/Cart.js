import React, { useState, useEffect } from 'react';
import cartService from '../services/cartService';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cartData = await cartService.getCart();
      setCart(cartData);
    } catch (error) {
      console.error('Error loading cart:', error);
      alert('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await cartService.updateCartItem(productId, quantity);
      loadCart();
    } catch (error) {
      alert('Failed to update cart');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await cartService.removeFromCart(productId);
      loadCart();
    } catch (error) {
      alert('Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      setCart({ cartItems: [], totalAmount: 0 });
    } catch (error) {
      alert('Failed to clear cart');
    }
  };

  if (loading) {
    return <div>Loading cart...</div>;
  }

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Shopping Cart</h2>
      
      {cart.cartItems.map(item => (
        <div key={item.id} style={{ 
          display: 'flex', 
          border: '1px solid #ddd', 
          padding: '1rem', 
          marginBottom: '1rem', 
          borderRadius: '8px' 
        }}>
          <img 
            src={item.productImageUrl} 
            alt={item.productName} 
            style={{ 
              maxWidth: '100px', 
              height: '100px', 
              objectFit: 'cover', 
              borderRadius: '4px',
              marginRight: '1rem'
            }} 
          />
          <div style={{ flex: 1 }}>
            <h4>{item.productName}</h4>
            <p>Price: ${item.price}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                style={{ 
                  backgroundColor: '#dc3545', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '4px', 
                  cursor: 'pointer' 
                }}
              >
                -
              </button>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                {item.quantity}
              </span>
              <button 
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                style={{ 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '4px', 
                  cursor: 'pointer' 
                }}
              >
                +
              </button>
            </div>
            <p>Total: ${item.totalPrice}</p>
          </div>
          <button 
            onClick={() => removeFromCart(item.productId)}
            style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              padding: '0.5rem 1rem', 
              borderRadius: '4px', 
              cursor: 'pointer',
              alignSelf: 'flex-start'
            }}
          >
            Remove
          </button>
        </div>
      ))}
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem', 
        borderTop: '2px solid #ddd', 
        textAlign: 'right' 
      }}>
        <h3>Total: ${cart.totalAmount}</h3>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button 
            onClick={clearCart}
            style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Clear Cart
          </button>
          <button 
            style={{ 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
