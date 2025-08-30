import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Mainlayout from './Layouts/Mainlayout';
import Feedpage from './Pages/Feedpage';
import Profile from './Pages/Profile';
import PostDetailPage from './Pages/PostDetailPage';
import Authlayout from './Layouts/Authlayout';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Notfoundpage from './Pages/Notfoundpage';
import ProtectedRoute from './Layouts/ProtectedRoute';
import AuthProtectedRoute from './Layouts/AuthoProtectedRote'; 
import ChangePassword from './Components/Card/ChangePassword';
const router = createBrowserRouter([
  {
    path: '', 
    element: <Mainlayout />,
    children: [
      { index: true, element: <ProtectedRoute><Feedpage /></ProtectedRoute> },
      { path: 'profile', element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: 'change-password', element: <ProtectedRoute><ChangePassword/></ProtectedRoute> },
     { path: "post-detail/:id", element: <ProtectedRoute><PostDetailPage /></ProtectedRoute> }, 
      { path: '*', element: <Notfoundpage /> },
    ],
  },
  {
    path: '/auth',
    element: <Authlayout />,
    children: [
      { path: 'register', element: <AuthProtectedRoute><Register /></AuthProtectedRoute> },
      { path: 'login', element: <AuthProtectedRoute><Login /></AuthProtectedRoute> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}