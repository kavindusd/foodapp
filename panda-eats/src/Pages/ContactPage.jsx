import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const ContactPage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const contactData = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    try{
      const response = await axios.post('http://localhost:5000/api/contacts', contactData);
      if(response.status === 201){
        alert('Message sent successfully!');
        navigate('/');
      }
    }
    catch(error){
      alert('Failed to send message. Please try again.');
    }
    finally{
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 pt-5 mb-5 animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Contact <span className="text-orange">Us</span></h2>
            <p className="text-muted">Have a question? We'd love to hear from you.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-4 shadow-sm rounded bg-white border">
            <div className="mb-3">
              <label className="form-label fw-semibold">Your Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter your name"
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Your Email</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="Enter your email"
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            
            <div className="mb-4">
              <label className="form-label fw-semibold">Message</label>
              <textarea 
                className="form-control" 
                rows="5" 
                placeholder="How can we help?"
                required 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button type="submit" className="btn order-now-btn w-100 py-2"
            disabled={isSubmitting}>
              {isSubmitting ?(<span><span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>sending</span>)
              : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;