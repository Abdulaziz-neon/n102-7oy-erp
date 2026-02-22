import { Layout, Menu } from 'antd';
import {
  HomeOutlined,
  AppstoreOutlined,
  SettingOutlined,
  FileOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

export const Sidebar = () => {
  const menuItems = [
    {
      key: '1',
      icon: <HomeOutlined />,
      label: 'Option 1',
    },
    {
      key: '2',
      icon: <AppstoreOutlined />,
      label: 'Option 2',
    },
    {
      key: '3',
      icon: <SettingOutlined />,
      label: 'Option 3',
    },
    {
      key: '4',
      icon: <FileOutlined />,
      label: 'Navigation One',
    },
    {
      key: '5',
      icon: <UserOutlined />,
      label: 'Navigation Two',
      children: [
        {
          key: '5-1',
          label: 'Sub Item 1',
        },
        {
          key: '5-2',
          label: 'Sub Item 2',
        },
      ],
    },
  ];

  return (
    <Sider
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: '#001529',
        zIndex: 100,
      }}
      width={200}
    >
      <div
        style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '18px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        Logo
      </div>
      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['5']}
        items={menuItems}
        onClick={(e) => {
          console.log('Menu item clicked:', e.key);
        }}
      />
    </Sider>
  );
};
