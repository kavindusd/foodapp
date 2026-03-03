import React from 'react';
import OrderStats from'../Components/OrderStats'

const EmployeeDashBoard = () => {
    const name = localStorage.getItem('userName') || 'User';

    return (
        <div className="dashboard-content">
            <header className="mb-4 border-bottom pb-2">
                <h2 className="fw-bold text-dark">Employee Portal</h2>
                <p className="text-muted">Welcome back, {name}! Here is your overview.</p>
            </header>

            {/* Dashboard Cards / Content go here */}
            <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                <h4>Recent Activity</h4>

                <div>
                    <h2 className="fw-bold mb-4">Order Overview</h2>
                    
                    {/* The 3 Cards appear here */}
                    <OrderStats />

                </div>
            </div>
        </div>
    );
}

export default EmployeeDashBoard;