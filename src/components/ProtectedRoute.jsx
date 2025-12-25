import { Navigate } from 'react-router-dom';
import { auth } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
  return auth.isLoggedIn() ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;