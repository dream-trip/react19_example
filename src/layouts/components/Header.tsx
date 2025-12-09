import { LogoutOutlined,  UserOutlined } from '@ant-design/icons';
import { Avatar, Dropdown, Layout,  Space } from 'antd';
import type { MenuProps } from 'antd';
import React from 'react';
const { Header: AntHeader } = Layout;
const Header: React.FC = () => {
  const handleLogout = () => {
    // Implement logout functionality here
    console.log('User logged out');
  };
  const items: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    }
  ]


  return (
    <AntHeader className="header">
      <div className="header-user">
        <Dropdown menu={{ items }}>
          <a onClick={e => e.preventDefault()}>
            <Space>
              <Avatar icon={<UserOutlined />} />
              Username
            </Space>
          </a>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;
