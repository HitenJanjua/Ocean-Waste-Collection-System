import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="pt-32 text-center text-body">Checking authentication...</div>;
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}
