import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../api.js';

// Admin pages open only after login
export default function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/admin/login" replace />;
}
