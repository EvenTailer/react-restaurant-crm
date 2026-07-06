import './assets/styles.scss';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './pages/Auth';
import MainLayout from './components/MainLayout/index.jsx';
import DashboardPage from './pages/Dashboard/index.jsx';
import EmployeesPage from './pages/Employees/index.jsx';
import EmployeeDetailPage from './pages/EmployeeDetail/index.jsx';
import MenuPage from './pages/Menu/index.jsx';
import TableDetailPage from './pages/TableDetail/index.jsx';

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
      element: <LoginPage />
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
          element: <DashboardPage />
        },
        {
          path: 'employees',
          element: <EmployeesPage />
        },
        {
          path: 'employee/:id',
          element: <EmployeeDetailPage />
        }, {
          path: 'menu',
          element: <MenuPage />
        },{
          path: 'table/:id',
          element:<TableDetailPage/>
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