import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import ProtectedRoute from './components/ProtectedRoute.js';

// Public Pages
import HomePage from './pages/HomePage.js';
import AdminLogin from './pages/AdminLogin.js';

// Admin Pages
import AdminLayout from './pages/AdminLayout.js';
import AdminDashboard from './pages/AdminDashboard.js';
import AdminEvents from './pages/AdminEvents.js';
import AdminVendors from './pages/AdminVendors.js';
import AdminContent from './pages/AdminContent.js';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="vendors" element={<AdminVendors />} />
            <Route path="content" element={<AdminContent />} />
          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
