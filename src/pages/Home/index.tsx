import MainMenu from "@/components/MainMenu";
import { Outlet } from "react-router-dom";
import { Utensils, Settings, User } from "lucide-react";
const menuList = [
  {
    id: 1,
    label: "菜单名称及分类",
    icon: <Utensils size={18} />,
    children: [
      { id: 11, label: "菜单分类", link: "/home/category" },
      { id: 12, label: "菜单名称", link: "/home/name" }
    ]
  },
  {
    id: 2,
    label: "订单管理",
    icon: <User size={18} />,
    children: [
      { id: 21, label: "今日订单", link: "/home/order/today" },
      { id: 22, label: "历史订单", link: "/home/order/history" }
    ]
  },
  {
    id: 3,
    label: "系统设置",
    icon: <Settings size={18} />,
    children: [
      { id: 31, label: "权限管理", link: "/home/power" },
      { id: 32, label: "角色管理" }
    ]
  }
];

const Home: React.FC = ()=>{

  return (
    <div className="grid grid-cols-[200px_1fr] h-full bg-gray-100">
      <div className="bg-blue-200"><MainMenu menu={menuList} /></div>
      <div className="bg-green-200 max-h-full "><Outlet /></div>
    </div>
  );
}



export default Home;
