/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { ConfirmProvider } from './contexts/ConfirmContext';
import { AppLayout } from './layouts/AppLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminRoute } from './components/auth/AdminRoute';
import { Dashboard } from './pages/Dashboard';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { CreatePostPage } from './pages/CreatePost';
import { ChannelsPage } from './pages/Channels';

// Admin Pages
import { AdminDashboard } from './pages/Admin/Dashboard';
import { AdminUsers } from './pages/Admin/Users';
import { AdminPosts } from './pages/Admin/Posts';
import { AdminChannels } from './pages/Admin/Channels';
import { AdminSettings } from './pages/Admin/Settings';
import { AdminNotices } from './pages/Admin/Notices';
import { AdminPlans } from './pages/Admin/Plans';
import { AdminAnalytics } from './pages/Admin/Analytics';
import { AdminLogs } from './pages/Admin/Logs';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <ConfirmProvider>
          <BrowserRouter>
            <Routes>
              {/* User Routes */}
              <Route element={<AppLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/create" element={<CreatePostPage />} />
                <Route path="/channels" element={<ChannelsPage />} />
                <Route path="/premium" element={<PlaceholderPage title="Premium" />} />
                <Route path="/help" element={<PlaceholderPage title="Help & Support" />} />
                <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="posts" element={<AdminPosts />} />
                  <Route path="channels" element={<AdminChannels />} />
                  <Route path="notices" element={<AdminNotices />} />
                  <Route path="plans" element={<AdminPlans />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="logs" element={<AdminLogs />} />
                </Route>
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ConfirmProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

