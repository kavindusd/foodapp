import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Row, Col, Card } from 'react-bootstrap';

const OrderStats = () =>{

    const[stats, setStats]= useState({pending: 0, preparing: 0, delivered: 0});

    useEffect(() =>{
        const fetchStats = async () =>{
            try{
                const res = await axios.get('/api/orders/status');
                setStats(res.data);
            }
            catch(error){
                alert(error);
            }
        };
        fetchStats();
    }, []);

    const cardData = [
        { label: 'Pending', value: stats.pending, icon: 'bi-clock-history', color: '#6c757d' },
        { label: 'Preparing', value: stats.preparing, icon: 'bi-fire', color: '#FF922C' },  
        { label: 'Delivered', value: stats.delivered, icon: 'bi-check2-circle', color: '#198754' } 
    ];

    return(
        <Row className="g-4 mb-4">
            {cardData.map((card, index) => (
                <Col key={index} md={4}>
                    <Card className="border-0 shadow-sm rounded-4 h-100">
                        <Card.Body className="d-flex align-items-center p-4">
                            <div 
                                className="rounded-circle d-flex align-items-center justify-content-center me-3" 
                                style={{ width: '60px', height: '60px', backgroundColor: `${card.color}15`, color: card.color }}
                            >
                                <i className={`${card.icon} fs-2`}></i>
                            </div>
                            <div>
                                <h6 className="text-secondary mb-1 fw-bold text-uppercase small" style={{ letterSpacing: '1px' }}>
                                    {card.label}
                                </h6>
                                <h2 className="mb-0 fw-bold" style={{ color: '#2d3436' }}>{card.value}</h2>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};
export default OrderStats;

