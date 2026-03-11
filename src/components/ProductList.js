import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import cartService from '../services/cartService';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProducts();
  }, [page, searchTerm]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = searchTerm 
        ? await productService.searchProducts(searchTerm, page)
        : await productService.getAllProducts(page);
      setProducts(data.content || []);
    } catch (error) {
      console.error('Error loading products:', error);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const addToCart = async (productId) => {
    try {
      await cartService.addToCart(productId, 1);
      alert('Product added to cart!');
    } catch (error) {
      alert('Failed to add to cart');
    }
  };

  if (loading) {
    return <div>Loading products...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearch}
          style={{ 
            width: '100%', 
            padding: '0.5rem', 
            fontSize: '1rem',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {products.map(product => (
          <div key={product.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '1rem', 
            textAlign: 'center' 
          }}>
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              style={{ 
                maxWidth: '100%', 
                height: '200px', 
                objectFit: 'cover', 
                borderRadius: '4px' 
              }} 
            />
            <h3 style={{ margin: '1rem 0' }}>{product.name}</h3>
            <p style={{ color: '#666' }}>{product.description}</p>
            <p style={{ 
              fontSize: '1.25rem', 
              fontWeight: 'bold', 
              color: '#007bff' 
            }}>
              ${product.price}
            </p>
            <p style={{ color: '#666' }}>Stock: {product.stockQuantity}</p>
            <button 
              onClick={() => addToCart(product.id)}
              style={{ 
                backgroundColor: '#28a745', 
                color: 'white', 
                border: 'none', 
                padding: '0.5rem 1rem', 
                borderRadius: '4px', 
                cursor: 'pointer',
                marginTop: '1rem'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button 
          onClick={() => setPage(Math.max(0, page - 1))}
          disabled={page === 0}
          style={{ 
            marginRight: '0.5rem', 
            padding: '0.5rem 1rem', 
            border: '1px solid #ddd', 
            backgroundColor: '#f8f9fa'
          }}
        >
          Previous
        </button>
        <span style={{ margin: '0 0.5rem' }}>Page {page + 1}</span>
        <button 
          onClick={() => setPage(page + 1)}
          style={{ 
            marginLeft: '0.5rem', 
            padding: '0.5rem 1rem', 
            border: '1px solid #ddd', 
            backgroundColor: '#f8f9fa'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
