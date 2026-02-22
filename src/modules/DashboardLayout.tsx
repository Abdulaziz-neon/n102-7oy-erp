import { Layout } from 'antd';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

const { Content } = Layout;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <Layout style={{ flex: 1, marginLeft: 200 }}>
        <Header />
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            background: '#fafafa',
            flex: 1,
            overflowY: 'auto',
          }}
        >
          {children}
        </Content>
      </Layout>
    </div>
  );
};
