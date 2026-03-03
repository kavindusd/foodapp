import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
    
    const [email, setEmail]= useState('');
    const[password, setPassword]= useState('');

    const navigate= useNavigate();
    const [loading, setLoading]=useState(false);

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setLoading(true);

        try{
            const response = await axios.post('/api/admins/login', {email, password});
            const {token, role, name} = response.data;
            localStorage.setItem('adminToken', token);
            localStorage.setItem('userRole', role);
            localStorage.setItem('userName', name);


            if(role == 'employee'){
                navigate('/admin/employeeDashboard');
            }
            else if(role == 'manager'){
                navigate('/admin/managerDashboard');
            }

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
                    <h2 className="fw-bold text-dark">Admin Login</h2>
                    <p className="text-secondary small">Access your dashboard</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold text-secondary">Email Address</label>
                        <input 
                            type="email" 
                            className="form-control custom-input"
                            placeholder="name@company.com" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>
                    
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
                        className="btn btn-login fw-bold text-white py-2 w-100" 
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
