import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
  // Check if user is authenticated (has valid token and userData in localStorage)
  if (!isAuthenticated()) {
    // If not authenticated, redirect to login page
    return <Navigate to="/auth/login" replace />;
  }

  // If authenticated, render the protected component
  return children;
};

export default ProtectedRoute;