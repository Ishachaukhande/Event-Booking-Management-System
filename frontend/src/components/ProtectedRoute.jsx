
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function getTokenPayload(token) {
  try {
    const payloadPart = token.split('.')[1];

    const base64 = payloadPart
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const paddedBase64 = base64.padEnd(
      Math.ceil(base64.length / 4) * 4,
      '='
    );

    return JSON.parse(atob(paddedBase64));

  } catch {
    return null;
  }
}

function ProtectedRoute({ children, allowedRoles }) {

  const location = useLocation();
  const { isAuthenticated, token } = useAuth();

  if (!isAuthenticated || !token) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  const user = getTokenPayload(token);

  if (!user || (user.exp && user.exp * 1000 <= Date.now())) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
