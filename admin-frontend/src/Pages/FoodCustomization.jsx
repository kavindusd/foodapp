import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import axios from 'axios';

const FoodCustomization = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState(null);

    useEffect(() => {
        const fetchFood = async () => {
            const res = await axios.get(`/api/foods/${id}`);
            setFormData(res.data);
        };
        fetchFood();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/foods/${id}`, formData);
            alert("Food updated successfully!");
            navigate('/inventory');
        } catch (err) {
            alert("Error updating food");
        }
    };

    if (!formData) return <div>Loading...</div>;

    return (
        <Container className="py-4">
            <Button variant="link" onClick={() => navigate(-1)} className="text-secondary mb-3">
                <i className="bi bi-arrow-left"></i> Back to Inventory
            </Button>
            
            <Card className="border-0 shadow-sm p-4 rounded-4">
                <h3 className="fw-bold mb-4" style={{ color: '#FF922C' }}>Customize: {formData.name}</h3>
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Food Name</Form.Label>
                                <Form.Control 
                                    value={formData.name} 
                                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Category</Form.Label>
                                <Form.Select 
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                >
                                    <option>Rices</option>
                                    <option>Kottu</option>
                                    <option>Noodles</option>
                                    <option>Salads</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    <h5 className="mt-4 border-bottom pb-2 text-secondary">Pricing Details</h5>
                    <Row>
                        {['small', 'medium', 'large'].map(size => (
                            <Col key={size} md={4}>
                                <Form.Group className="mb-3 text-capitalize">
                                    <Form.Label>{size} Price</Form.Label>
                                    <Form.Control 
                                        type="number"
                                        value={formData.price[size]} 
                                        onChange={(e) => setFormData({
                                            ...formData, 
                                            price: {...formData.price, [size]: e.target.value}
                                        })} 
                                    />
                                </Form.Group>
                            </Col>
                        ))}
                    </Row>

                    <Button type="submit" className="mt-4 border-0 py-2 px-5" style={{ backgroundColor: '#FF922C' }}>
                        Save Changes
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};

export default FoodCustomization;