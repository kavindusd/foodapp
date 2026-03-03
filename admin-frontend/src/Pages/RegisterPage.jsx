import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';

const RegisterPage = () => {

    const[email, setEmail]= useState('');
    const[name, setName]= useState('');
    const[role, setRole]= useState('');
    const[password, setPassword]= useState('');

    const navigate= useNavigate();
    const [loading, setLoading]=useState(false);

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setLoading(true);

        try{
            const response = await axios.post('/api/admins/register', {email, name, role, password});
            const {token, userRole} = response.data;
            console.log(response.data);
            localStorage.setItem('adminToken', token);

            alert("new admin created");
            navigate('/login');


        }
        catch(error){
            alert("invalid Credential or server error");
        }

        finally{
            setLoading(false);
        }
    }

    return (
        <div className="login-wrapper d-flex align-items-center justify-content-center">
            <div className="login-card shadow-sm p-4">
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-dark">Create Admin</h2>
                    <p className="text-secondary small">Register a new administrator account</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    {/* Full Name Input */}
                    <div className="mb-3">
                        <label className="form-label small fw-semibold text-secondary">Full Name</label>
                        <input 
                            type="text" 
                            className="form-control custom-input"
                            placeholder="Your Name" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Email Input */}
                    <div className="mb-3">
                        <label className="form-label small fw-semibold text-secondary">Email Address</label>
                        <input 
                            type="email" 
                            className="form-control custom-input"
                            placeholder="name@email.com" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Role Selection Dropdown */}
                    <div className="mb-3">
                        <label className="form-label small fw-semibold text-secondary">Admin Role</label>
                        <select 
                            className="form-select custom-input" 
                            value={role} 
                            onChange={(e) => setRole(e.target.value)}
                            required
                        >
                            <option value="" disabled>Select a role</option>
                            <option value="employee">Employee</option>
                            <option value="manager">Manager</option>
                        </select>
                    </div>
                    
                    {/* Password Input */}
                    <div className="mb-4">
                        <label className="form-label small fw-semibold text-secondary">Password</label>
                        <input 
                            type="password" 
                            className="form-control custom-input"
                            placeholder="••••••••" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="btn btn-login w-100 fw-bold text-white py-2" 
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : "Register Admin"}
                    </button>
                </form>
            </div>
        </div>
    );

};

export default RegisterPage;