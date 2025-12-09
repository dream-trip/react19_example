import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { routes } from './routes';

export default function AppRoutes() {
  const typedRoutes = routes as RouteObject[];
  const element = useRoutes(typedRoutes);
  return <Suspense fallback={<div>Loading...</div>}>{element}</Suspense>;
}






