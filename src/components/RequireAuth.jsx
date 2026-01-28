import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEco } from '../context/EcoContext';

const RequireAuth = ({ children, allowedRoles }) => {
    const { user } = useEco();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!user) {
            navigate('/login', { state: { from: location }, replace: true });
        } else if (allowedRoles && !allowedRoles.includes(user.role)) {
            // Redirect to their appropriate dashboard if they are logged in but wrong role
            /* 
               Simulate "Unauthorized" by just sending them to their own dashboard or home
               In a real app, show a 403 page.
            */
            navigate('/');
        }
    }, [user, navigate, location, allowedRoles]);

    if (!user) {
        return null; // Or a loading spinner
    }

    return children;
};

export default RequireAuth;
