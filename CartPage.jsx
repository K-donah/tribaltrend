import React, { useState } from 'react';
import { formatCurrency } from './helpers'; // ✅ Use the imported helper

function CartPage({ cart, updateQuantity, removeFromCart, placeOrder, user, setCurrentView }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handlePlaceOrder = async () => {
    if (!user) {
      alert('Please login to place an order');
      setCurrentView('login');
      return;
    }

    const order = await placeOrder();
    if (order) {
      setOrderDetails(order);
      setOrderPlaced(true);
    }
  };

  if (orderPlaced && orderDetails) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <div className="card p-4 shadow">
              <i className="fas fa-check-circle text-success" style={{ fontSize: '4rem' }}></i>
              <h2 className="mt-3">Order Placed Successfully!</h2>
              <p>Your order ID is: <strong>#{orderDetails.id || 'N/A'}</strong></p>
              <p>Total Amount: <strong>{formatCurrency(orderDetails.total)}</strong></p>
              <p>Status: <span className="badge bg-info">{orderDetails.status || 'Pending'}</span></p>
              <button 
                className="btn btn-primary mt-3"
                onClick={() => setOrderPlaced(false)}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <i className="fas fa-shopping-cart" style={{ fontSize: '4rem', color: '#6f42c1' }}></i>
            <h2 className="mt-3">Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <button className="btn btn-primary" onClick={() => setCurrentView('products')}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Shopping Cart</h2>
      <div className="row">
        <div className="col-lg-8">
          <div className="card p-3 mb-4 shadow">
            {cart.map(item => (
              <div key={item.id} className="d-flex align-items-center mb-4">
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} className="me-3" />
                <div className="flex-grow-1">
                  <h5>{item.name}</h5>
                  <p className="text-muted mb-0">{formatCurrency(item.price)}</p>
                </div>
                <div className="d-flex align-items-center">
                  <button 
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="mx-2">{item.quantity}</span>
                  <button 
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                  <button 
                    className="btn btn-sm btn-danger ms-3"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-3 shadow">
            <h5 className="card-title">Order Summary</h5>
            {cart.map(item => (
              <div key={item.id} className="d-flex justify-content-between mb-2">
                <span>{item.name} x {item.quantity}</span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between">
              <strong>Total</strong>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <button 
              className="btn btn-primary w-100 mt-3"
              onClick={handlePlaceOrder}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
