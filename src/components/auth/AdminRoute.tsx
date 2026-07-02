import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader } from '../ui/Loader';

export const AdminRoute: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader fullScreen />;
  
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
