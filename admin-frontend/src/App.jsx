import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';
import MainLayout from './Components/MainLayout';
import EmployeeDashboard from './Pages/EmployeeDashboard';
import ManagerDashboard from './Pages/ManagerDashboard';
import OrderPage from './Pages/OrderPage';
import Inventory from './Pages/Inventory';
import FoodCustomization from './Pages/FoodCustomization';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      
      {/*Login Page */}
      <Route path="/login" element={<LoginPage />} />

      {/*Register Page */}
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<MainLayout />}>
        <Route path="/admin/employeeDashboard" element={<EmployeeDashboard />} />
        <Route path="/admin/managerDashboard" element={<ManagerDashboard />} />
        <Route path="/admin/orders" element={<OrderPage />} />
        <Route path="/admin/inventory" element={<Inventory />} />
        <Route path="/admin/inventory/customize/:id" element={<FoodCustomization />} />
      </Route>
      
      {/* 4. Catch-all: 404 Page */}
      <Route path="*" element={<h1>404: Page Not Found</h1>} />
    </Routes>
  );
}

export default App;