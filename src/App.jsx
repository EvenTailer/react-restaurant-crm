import React, { Suspense, lazy } from 'react';
import './assets/styles.scss';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainLayout from './components/MainLayout/index.jsx';

// add lazy loading 
const LoadingPage = lazy(()=>import('./pages/Auth'));
const DashboardPage = lazy(() => import('./pages/Dashboard/index.jsx'));
const EmployeesPage = lazy(() => import('./pages/Employees/index.jsx'));
const EmployeeDetailPage = lazy(() => import('./pages/EmployeeDetail/index.jsx'));
const MenuPage = lazy(() => import('./pages/Menu/index.jsx'));
const TableDetailPage = lazy(() => import('./pages/TableDetail/index.jsx'));



const withSuspense = (Component) => (
  <Suspense fallback={
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif', color: '#3b82f6' }}>
      <h3>Loading page section...</h3>
    </div>
  }>
    <Component />
  </Suspense>
);

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

const App = () => {

  // seatting up routing between pages
  const router = createBrowserRouter([
    {
      path: '/login',
      element: withSuspense(LoadingPage),
    },
    {
      path: '/',
      element: (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: withSuspense(DashboardPage),
        },
        {
          path: 'employees',
          element: withSuspense(EmployeesPage),
        },
        {
          path: 'employee/:id',
          element: withSuspense(EmployeeDetailPage),
        }, {
          path: 'menu',
          element: withSuspense(MenuPage)
        },{
          path: 'table/:id',
          element:withSuspense(TableDetailPage)
        }
      ]
    },
    {
      path: '*',
      element: <Navigate to="/" replace />
    }

  ]);

  return <RouterProvider router={router} />



};

export default App;