import { Form, Input, Button, Card, Row, Col, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { authService } from '../../services';
import '../../index.css';

export const Login = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: { email: string; password: string }) => {
    try {
      setLoading(true);
      const response = await authService.login({
        email: values.email,
        password: values.password,
      });

      // Store tokens
      localStorage.setItem('access_token', response.accessToken);
      localStorage.setItem('refresh_token', response.refreshToken);
      localStorage.setItem('auth', 'true');
      localStorage.setItem('user', JSON.stringify(response.user));

      message.success('Muvaffaqiyatli kirish!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || 'Loginni amalga oshirishda xato!';
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Row justify="center" align="middle" style={{ minHeight: '100vh', width: '100%' }}>
        <Col xs={24} sm={22} md={18} lg={12} xl={9}>
          <Card
            style={{
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              borderRadius: '8px',
              border: 'none',
              width: '100%',
            }}
            bodyStyle={{ padding: '48px 40px' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: '#1f1f1f' }}>
                Login
              </h1>
            </div>

            <Form
              form={form}
              name="login"
              layout="vertical"
              onFinish={onFinish}
              autoComplete="off"
              style={{ width: '100%' }}
            >
              <Form.Item
                name="email"
                label={<span style={{ fontSize: '14px', fontWeight: '500' }}>Email</span>}
                rules={[
                  { required: true, message: 'Emailingizni kiriting!' },
                  { type: 'email', message: 'Email noto\'g\'ri' },
                ]}
                style={{ marginBottom: '20px' }}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="email@example.com"
                  size="large"
                  style={{ width: '100%' }}
                />
              </Form.Item>

              <Form.Item
                name="password"
                label={<span style={{ fontSize: '14px', fontWeight: '500' }}>Parol</span>}
                rules={[
                  { required: true, message: 'Parolingizni kiriting!' },
                  { min: 4, message: 'Parol kamida 4 ta belgidan iborat bo\'lishi kerak' },
                ]}
                style={{ marginBottom: '24px' }}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="Parolingiz"
                  size="large"
                  style={{ width: '100%' }}
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  loading={loading}
                  disabled={loading}
                  style={{ fontWeight: 'bold', height: '44px', fontSize: '16px' }}
                >
                  {loading ? 'Kirish...' : 'Kirish'}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};
