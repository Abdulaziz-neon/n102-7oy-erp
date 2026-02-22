import { Card, Row, Col } from 'antd';
import { CreditCardOutlined, ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';

export const Home = () => {
  return (
    <div>
      <h1 style={{ fontSize: '24px', marginBottom: '24px', color: '#1f1f1f' }}>
        Bosh sahifa
      </h1>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
            bordered={false}
          >
            <div style={{ textAlign: 'center' }}>
              <CreditCardOutlined style={{ fontSize: '32px', color: '#1890ff', marginBottom: '16px' }} />
              <h3 style={{ marginBottom: '8px' }}>Card 1</h3>
              <p style={{ color: '#666' }}>Bu yerda qandaydir ma'lumot bo'lishi mumkin</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
            bordered={false}
          >
            <div style={{ textAlign: 'center' }}>
              <ShoppingCartOutlined style={{ fontSize: '32px', color: '#52c41a', marginBottom: '16px' }} />
              <h3 style={{ marginBottom: '8px' }}>Card 2</h3>
              <p style={{ color: '#666' }}>Bu yerda qandaydir ma'lumot bo'lishi mumkin</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
            bordered={false}
          >
            <div style={{ textAlign: 'center' }}>
              <UserOutlined style={{ fontSize: '32px', color: '#faad14', marginBottom: '16px' }} />
              <h3 style={{ marginBottom: '8px' }}>Card 3</h3>
              <p style={{ color: '#666' }}>Bu yerda qandaydir ma'lumot bo'lishi mumkin</p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};
