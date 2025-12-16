import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthGuard } from './guards';
const Login = lazy(()=>import('@/pages/Login'));
const Home = lazy(()=>import('@/pages/Home'));
const NotFoundLazy = lazy(()=>import('@/pages/NotFound'));
const FoodCategory = lazy(()=>import('@/components/FoodCategory'));
const PowerManage = lazy(()=>import('@/components/PowerManage'));
const FlowDrag = lazy(()=>import('@/pages/FlowDrag'));

export const routes = [
  {
    path: '/',
    element: <Navigate to="/flow" replace />
  },
  {
    path: '/home',
    element: (<AuthGuard><Home /></AuthGuard>), //主布局
    children: [
      {
        index: true, //等价于path: ''
        element: <div>欢迎使用后台管理系统</div>
      },
      {
          path: 'category',
          element: <FoodCategory />
      },
      {
        path: 'name',
        element: <div>菜单名称页面</div>
      },
      {
        path: 'order/today',
        element: <div>今日订单页面</div>
      },
      {
        path: 'order/history',
        element: <div>历史订单页面</div>
      },
      {
        path: 'power',
        element: <PowerManage />
      }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/flow',
    element: <FlowDrag/>
  },
  {
    path: '*',
    element: <NotFoundLazy />
  }
];
