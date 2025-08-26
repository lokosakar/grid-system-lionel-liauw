"use client"

import React from 'react';
import { Row, Col, Typography, Button } from 'antd';
import 'antd/dist/reset.css'; // Import Ant Design styles

const { Text } = Typography;

// Main component for the responsive grid page.
const App = () => {
  return (
    // Added a colorful gradient to the main container for a lively background.
    <div style={{
      padding: '24px',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #a8c0ff, #3f2b96)',
      textAlign: 'center'
    }}>
      <Text style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', color: '#fff' }}>
        Ant Design Responsive Grid
      </Text>
      
      {/* The Row component provides a horizontal layout. */}
      <Row justify="center" align="middle" style={{ width: '100%', maxWidth: '800px' }}>
        {/* Left column with a soft yellow-orange background. */}
        <Col xs={24} md={12} style={{ padding: '16px' }}>
          <div style={{
            background: '#ffc107',
            padding: '40px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease-in-out',
            cursor: 'pointer'
          }}>
            <Text style={{ fontSize: '24px', color: '#fff', fontWeight: 'bold' }}>Welcome</Text>
          </div>
        </Col>

        {/* Right column with a calming light blue background. */}
        <Col xs={24} md={12} style={{ padding: '16px' }}>
          <div style={{
            background: '#2196f3',
            padding: '40px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease-in-out',
            cursor: 'pointer'
          }}>
            <Button
              type="primary"
              size="large"
              style={{
                background: '#4CAF50',
                borderColor: '#4CAF50',
                fontWeight: 'bold',
                padding: '0 24px',
                height: '48px'
              }}
            >
              Click Me
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default App;
