import { useState } from 'react';
import { Layout, Menu, Card, Table, Tag, Button, Space, Statistic, Row, Col } from 'antd';
import {
  DashboardOutlined,
  ShoppingOutlined,
  UserOutlined,
  DollarOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;

// API_URL will be used when implementing API calls
// const API_URL = import.meta.env.VITE_API_URL || 'http://api.localhost';

type MenuItem = Required<MenuProps>['items'][number];

const menuItems: MenuItem[] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'orders',
    icon: <ShoppingOutlined />,
    label: 'Orders',
  },
  {
    key: 'users',
    icon: <UserOutlined />,
    label: 'Users',
  },
  {
    key: 'transactions',
    icon: <DollarOutlined />,
    label: 'Transactions',
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
];

// Mock data
const ordersData = [
  {
    key: '1',
    id: 'ORD-001',
    user: 'John Doe',
    service: 'Telegram Premium',
    amount: '50,000 UZS',
    status: 'completed',
    date: '2024-01-15 10:30',
  },
  {
    key: '2',
    id: 'ORD-002',
    user: 'Jane Smith',
    service: 'ChatGPT Plus',
    amount: '150,000 UZS',
    status: 'pending',
    date: '2024-01-15 11:15',
  },
];

const columns = [
  {
    title: 'Order ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'User',
    dataIndex: 'user',
    key: 'user',
  },
  {
    title: 'Service',
    dataIndex: 'service',
    key: 'service',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => {
      const color = status === 'completed' ? 'green' : status === 'pending' ? 'orange' : 'red';
      return <Tag color={color}>{status.toUpperCase()}</Tag>;
    },
  },
  {
    title: 'Date',
    dataIndex: 'date',
    key: 'date',
  },
  {
    title: 'Action',
    key: 'action',
    render: () => (
      <Space size="middle">
        <Button type="link" size="small">View</Button>
        <Button type="link" size="small">Fulfill</Button>
      </Space>
    ),
  },
];

function App() {
  const [selectedKey, setSelectedKey] = useState('dashboard');

  const renderContent = () => {
    switch (selectedKey) {
      case 'dashboard':
        return (
          <div>
            <Row gutter={16} style={{ marginBottom: 24 }}>
              <Col span={6}>
                <Card>
                  <Statistic title="Total Orders" value={1128} />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic title="Pending Orders" value={23} />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic title="Total Revenue" value={12500000} suffix="UZS" />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic title="Active Users" value={456} />
                </Card>
              </Col>
            </Row>
            <Card title="Recent Orders">
              <Table columns={columns} dataSource={ordersData} pagination={false} />
            </Card>
          </div>
        );
      case 'orders':
        return (
          <Card title="All Orders">
            <Table columns={columns} dataSource={ordersData} />
          </Card>
        );
      default:
        return <Card>{selectedKey} content coming soon...</Card>;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" width={200}>
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.3)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
          Uzhamyon
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => setSelectedKey(key)}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 20 }}>Admin Dashboard</h1>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', minHeight: 280 }}>
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;
