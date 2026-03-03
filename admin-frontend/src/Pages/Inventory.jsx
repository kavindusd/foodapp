import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Badge, Card, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Inventory = () =>{

    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const Navigate = useNavigate();


    const fetchFoods = async() =>{
        try{
            const res = await axios.get('/api/foods');
            setFoods(res.data);
        }
        catch(error){
            alert("error loding food items", error);

        }
        finally{
            setLoading(false);
        }
    };

    useEffect(()=>{ fetchFoods(); },[]);

    const AvailabilitySwitch = async (e, foodId, availbility)=>{

        e.stopPropagation();
        const updatedFoods = foods.map(food => 
            food._id === foodId ? { ...food, isAvailable: !availbility } : food
        );
        setFoods(updatedFoods);
        try{
            await axios.put(`/api/foods/availability/${foodId}`, {isAvailable: !availbility});
        }
        catch(error){
            alert("Failed to update availability", error);
        }
    }

    const handleClick = (id) =>{

        Navigate(`/admin/inventory/customize/${id}`);
    }

    const availableFoods = foods.filter(food => food.isAvailable);
    const unavailableFoods = foods.filter(food => !food.isAvailable);

    if (loading) return <div className="text-center p-5"><Spinner animation="border" variant="warning" /></div>;

    const FoodList = ({ data, title, statusColor }) => (
        <div className="mb-5">
            <div className="d-flex align-items-center mb-3">
                <div className="status-light me-2" style={{ backgroundColor: statusColor }}></div>
                <h4 className="fw-bold m-0 text-dark">{title} ({data.length})</h4>
            </div>
            {data.map(food => (
                <Card key={food._id} className="inventory-card mb-2 border-0 shadow-sm">
                    <Card.Body className="d-flex align-items-center py-2 px-3">
                        <div className="d-flex align-items-center flex-grow-1" onClick={() => handleClick(food._id)} style={{ cursor: 'pointer' }}>
                        <img src={food.image} alt={food.name} className="food-img-mini rounded" />
                        
                        <div className="ms-3 flex-grow-1">
                            <div className="d-flex align-items-center">
                                <span className="fw-bold text-dark me-2">{food.name}</span>
                                <Badge bg="light" text="dark" className="border small-badge">{food.foodCode}</Badge>
                            </div>
                            <small className="text-muted">{food.category}</small>
                        </div>

                        <div className="text-end me-4 d-none d-md-block">
                            <small className="text-secondary d-block">Price (M)</small>
                            <span className="fw-bold text-dark">Rs.{food.price.medium}.00</span>
                        </div>

                        <div className="ms-auto d-flex align-items-center">
                            <span className="me-3 small fw-bold text-secondary">
                                {food.isAvailable ? 'In Stock' : 'Out of Stock'}
                            </span>
                            <div className="ms-auto" onClick={(e) => e.stopPropagation()}>
                            <Form.Check 
                                type="switch"
                                id={`switch-${food._id}`}
                                checked={food.isAvailable}
                                onChange={(e) => AvailabilitySwitch(e,food._id, food.isAvailable)}
                                className="custom-switch"
                            />
                            </div>
                        </div>
                        </div>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );

    return (
        <Container fluid className="p-4">
            <h2 className="fw-bold mb-4">Inventory Management</h2>
            <FoodList data={availableFoods} title="Available Items" statusColor="#198754" />
            <FoodList data={unavailableFoods} title="Unavailable Items" statusColor="#dc3545" />
        </Container>
    );
};

export default Inventory;