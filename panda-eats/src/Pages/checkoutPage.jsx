import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CheckoutPage = () => {

    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    
    const [formData,setFormData] = useState({
        name: '',
        phone:'',
        address:'',
        city:'',
        paymentMethod:'cash'
     });

     const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]: e.target.value});
     };

     const handleSubmit = async (e) =>{
        e.preventDefault();
        setIsSubmitting(true);

        const orderData = {
            customer:{
                name: formData.name,
                phone: formData.phone,
                address: formData.address,
                city: formData.city
            },
            items: cartItems.map(item => ({
                foodId: item.id,
                name: item.name,
                size: item.size,
                price: item.totalprice,
                quantity: item.qty
            })),
            totalAmount: cartTotal,
            paymentMethod: formData.paymentMethod
        };

        try{
            const response = await axios.post('http://localhost:5000/api/orders', orderData);
            if(response.status === 201){
                alert('Order placed successfully!');
                clearCart();
                navigate('/');
            }
        }
        catch(error){
            alert('Failed to place order. Please try again.');
        }
        finally{
            setIsSubmitting(false);
        }
     };

     if(cartItems.length === 0){
        return <div className="container mt-5 pt-5 text-center">Your cart is empty</div>;
    };

    return (
        <div className="container mt-5 pt-5 mb-5 animate-fade-in">
            <div className="row g-5">
                <div className="col-md-7">
                    <h4 className="mb-4 fw-bold">Delivery <span className="text-orange">Information</span></h4>
                    <form onSubmit={handleSubmit} className="checkout-form p-4 shadow-sm rounded bg-white">
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Full Name</label>
                            <input type="text" name="name" className="form-control" required onChange={handleChange} value={formData.name} />
                        </div>
                        
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Phone Number</label>
                                <input type="tel" name="phone" className="form-control" placeholder="07x-xxxxxxx" required onChange={handleChange} value={formData.phone} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">City</label>
                                <input type="text" name="city" className="form-control" required onChange={handleChange} value={formData.city} />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Delivery Address</label>
                            <textarea name="address" className="form-control" rows="3" required onChange={handleChange} value={formData.address}></textarea>
                        </div>

                        <hr className="my-4" />

                        <h5 className="mb-3 fw-bold">Payment Method</h5>
                        <div className="form-check mb-2">
                            <input className="form-check-input" type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleChange} />
                            <label className="form-check-label">Cash on Delivery</label>
                        </div>
                        <div className="form-check mb-4">
                            <input className="form-check-input" type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} />
                            <label className="form-check-label">Credit / Debit Card</label>
                        </div>

                        <button 
                            type="submit" 
                            className="btn order-now-btn w-100 py-3 fs-5" 
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <span><span className="spinner-border spinner-border-sm me-2"></span>Processing...</span>
                            ) : "Confirm Order"}
                        </button>
                    </form>
                </div>

                <div className="col-md-5">
                    <div className="card border-0 shadow-sm sticky-top" style={{ top: '100px' }}>
                        <div className="card-body p-4">
                            <h4 className="fw-bold mb-4">Order Summary</h4>
                            {cartItems.map((item, index) => (
                                <div key={index} className="d-flex justify-content-between align-items-center mb-3">
                                    <div>
                                        <h6 className="mb-0 fw-bold">{item.name} <span className="text-muted small">x{item.qty}</span></h6>
                                        <small className="text-muted text-capitalize">{item.size}</small>
                                    </div>
                                    <span className="fw-semibold">Rs. {item.totalprice}.00</span>
                                </div>
                            ))}
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <span>Rs. {cartTotal}.00</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Delivery Fee</span>
                                <span className="text-success">FREE</span>
                            </div>
                            <div className="d-flex justify-content-between mt-3 pt-3 border-top">
                                <h5 className="fw-bold">Total</h5>
                                <h5 className="fw-bold text-orange">Rs. {cartTotal}.00</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ); 
};

export default CheckoutPage;