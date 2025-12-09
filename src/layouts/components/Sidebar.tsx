import {
  DashboardOutlined,
  HomeOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { Menu, type MenuProps } from "antd";
import React, { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, _] = useState(false);
  const [selectedKey, setSelectedKey] = useState(location.pathname);
  const items: MenuProps['items'] = useMemo(() => [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Home",
    },
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
    {
      key: "/profile",
      icon: <UserOutlined />,
      label: "Profile",
    },
  ], []);
  const handleMenuClick = (e: any) => {
    setSelectedKey(e.key);
    navigate(e.key);
  };

  return (
    <Menu
      theme="dark"
      mode="inline"
      // selectedKeys is now controlled by the current URL path
      selectedKeys={[selectedKey]}
      onClick={handleMenuClick}
      inlineCollapsed={collapsed}
      items={items} // <-- FIX: Use the items property
    />
  );
};

export default Sidebar;
