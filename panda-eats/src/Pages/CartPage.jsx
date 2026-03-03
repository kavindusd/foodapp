import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, cartTotal} = useCart();
  const navigate = useNavigate();

  return (
    <div className="container mt-5 pt-5">
      <h2 className="fw-bold mb-4">Your <span className="text-orange">Panda Cart</span></h2>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x display-1 text-muted"></i>
          <p className="fs-4 mt-3">Your Panda cart is empty.</p>
          <button className="btn order-now-btn px-4" onClick={() => navigate('/foods')}>Go to Menu</button>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Portion</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img src={item.image} alt="" style={{ width: '50px', marginRight: '15px' }} />
                          <span className="fw-bold">{item.name}</span>
                        </div>
                      </td>
                      <td className="text-capitalize">{item.size}</td>
                      <td>{item.qty}</td>
                      <td>Rs. {item.totalprice}.00</td>
                      <td>
                        <button className="btn text-danger" onClick={() => removeFromCart(item.id, item.size)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm border-0 p-4 bg-light">
              <h4 className="fw-bold mb-4">Order Summary</h4>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>Rs. {cartTotal}.00</span>
              </div>
              <div className="d-flex justify-content-between mb-4 fw-bold fs-5 border-top pt-3">
                <span>Total</span>
                <span className="text-orange">Rs. {cartTotal}.00</span>
              </div>
              <button className="btn order-now-btn w-100 py-3" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;