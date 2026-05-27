import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MASTER_ADMIN_EMAIL = 'sahusatyam244005@gmail.com';

const AdminRoute = ({ children }) => {
    const { isLoggedIn, user } = useAuth();
    const location = useLocation();

    if (!isLoggedIn) {
        // Redirect them to the login page, but save the current location they were trying to go to
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (user?.email !== MASTER_ADMIN_EMAIL) {
        // Logged in, but not an admin. Harmlessly redirect to their regular dashboard.
        return <Navigate to="/dashboard" replace />;
    }

    // They are the master admin, let them see the secure dashboard.
    return children;
};

export default AdminRoute;
