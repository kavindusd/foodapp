import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';


const SideNavbar = () => {
  const role = localStorage.getItem('userRole');
  const navigate = useNavigate();

  const menuItems = {
    employee: [
      { label: 'Dashboard', icon: 'bi-grid-1x2', path: "/admin/employeeDashboard"  },
      { label: 'Orders', icon: 'bi-cart3', path: '../admin/orders' },
      { label: 'Inventory', icon: 'bi-archive', path: '../admin/Inventory' },
      { label: 'Profile', icon: 'bi-person', path: '../Pages/ProfilePage' },
    ],
    manager: [
      { label: 'Dashboard', icon: 'bi-speedometer2', path: "/admin/managerDashboard"},
      { label: 'Orders', icon: 'bi-cart3', path: '/orders' },
      { label: 'Statistics', icon: 'bi-graph-up-arrow', path: '/stats' },
      { label: 'Profile', icon: 'bi-person', path: '/profile' },
    ]
  };

  const activeMenu = menuItems[role] || [];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="custom-sidebar d-flex flex-column vh-100 border-end">
      {/* Brand Section */}
      <div className="sidebar-brand px-4 py-4">
        <h4 className="fw-bold m-0" style={{ color: '#FF922C' }}>Panda<span>Foods</span></h4>
      </div>

      {/* Navigation Section */}
      <Nav className="flex-column px-3">
        {activeMenu.map((item, index) => (
          <Nav.Item key={index} className="mb-1">
            <Nav.Link 
              as={NavLink} 
              to={item.path} 
              className="sidebar-link d-flex align-items-center"
            >
              <i className={`${item.icon} me-3`}></i>
              <span className="link-text">{item.label}</span>
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {/* Footer Section */}
      <div className="mt-auto p-3 border-top">
        <button onClick={handleLogout} className="logout-btn w-100 d-flex align-items-center justify-content-start">
          <i className="bi bi-box-arrow-left me-3"></i>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default SideNavbar;