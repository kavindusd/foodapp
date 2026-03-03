import React,{useState, useEffect, use} from 'react';
import axios from 'axios';
import { Table, Form, Badge, Card, Row, Col } from 'react-bootstrap';

const OrderPage = () =>{
    const[orders, setOrders]= useState([]);

    const fetchOrders = async () =>{
        const response = await axios.get('/api/orders');
        setOrders(response.data);
    };

    useEffect(()=>{fetchOrders();},[]);

    const handleStatusChange = async (orderId, newStatus) =>{

        try{
            await axios.put(`/api/orders/status/${orderId}`, {status: newStatus});
            fetchOrders();
        }
        catch(error){
            alert(error);
        }
    };

    const deleteOrder = async (orderId)=>{
        if (!window.confirm("Are you sure you want to delete this order?")) return;
        try{
            await axios.delete(`/api/orders/${orderId}`);
            fetchOrders();
            alert("Order deleted successfully");
        }
        catch(error){
            alert(error);
        }
    }

    const onQueue = orders.filter(order =>order.status === 'pending' || order.status === 'preparing');
    const completed = orders.filter(order => order.status === 'delivered');

    const OrderTable = ({ data, title, color }) => (
        <Card className="border-0 shadow-sm mb-5 rounded-4">
        <Card.Header className="bg-white py-3 border-bottom">
            <h5 className="mb-0 fw-bold" style={{ color: color }}>{title} ({data.length})</h5>
        </Card.Header>
        <Table hover responsive className="mb-0 align-middle">
            <thead className="bg-light">
            <tr className="small text-uppercase text-secondary">
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {data.map(order => (
                <tr key={order._id}>
                <td className="fw-bold small text-muted">#{order._id.slice(-6)}</td>
                <td>
                    <div className="fw-bold">{order.customer.name}</div>
                    <div className="small text-muted">{order.customer.phone}</div>
                </td>
                <td>
                    {order.items.map((item, idx) => (
                    <div key={idx} className="small">
                        <Badge bg="light" text="dark" className="border me-1">
                        {item.foodId?.foodCode || 'N/A'}
                        </Badge> 
                        {item.name} <span className="text-primary">x{item.quantity}</span>
                    </div>
                    ))}
                </td>
                <td className="fw-bold text-dark">Rs.{order.totalAmount}</td>
                <td>
                    <Form.Select 
                    size="sm" 
                    value={order.status}
                    className="rounded-pill px-3"
                    style={{ width: '140px', borderColor: order.status === 'delivered' ? '#198754' : '#FF922C' }}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="delivered">Delivered</option>
                    </Form.Select>
                </td>
                <td className='text-center'>
                    <button
                        className="btn btn-link text-secondary p-0 border-0 delete-icon-btn"
                        onClick={() => deleteOrder(order._id)}
                    >
                        <i className="bi bi-trash3 text-danger fs-5"></i>
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </Table>
        </Card>
    );
    
    return (
        <div className="p-2">
            <h2 className="fw-bold mb-4">Order Management</h2>
            <OrderTable data={onQueue} title="On Queue" color="#FF922C" />
            <OrderTable data={completed} title="Completed" color="#6c757d" />
        </div>
    );

}

export default OrderPage;