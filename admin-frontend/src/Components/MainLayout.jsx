import React from 'react';
import { Outlet } from 'react-router-dom';
import SideNavbar from './SideNavbar';
import { Container, Row, Col } from 'react-bootstrap';

const MainLayout = () => {
  return (
    <Container fluid className="vh-100 overflow-y: auto p-0">
      <Row className="g-0 h-100">
        <Col xs="auto">
          <SideNavbar />
        </Col>

        <Col className="min-vh-100">
          <div className="p-4">
            <Outlet /> 
          </div>
        </Col>  
      </Row>
    </Container>
  );
};

export default MainLayout;