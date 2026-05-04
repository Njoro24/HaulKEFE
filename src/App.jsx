import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { PrivateRoute } from './components/PrivateRoute';

// Public pages
import { HomePage } from './pages/HomePage';
import { DriversPage } from './pages/DriversPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Driver pages
import { DriverDashboard } from './pages/driver/DriverDashboard';
import { DriverOnboarding } from './pages/driver/DriverOnboarding';
import { ActiveTrip } from './pages/driver/ActiveTrip';

// Shipper pages
import { ShipperDashboard } from './pages/shipper/ShipperDashboard';
import { PostCargo } from './pages/shipper/PostCargo';

// Profile page
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/drivers" element={<DriversPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Driver Routes */}
            <Route
              path="/driver/dashboard"
              element={
                <PrivateRoute requiredRole="driver">
                  <DriverDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/driver/onboarding"
              element={
                <PrivateRoute requiredRole="driver">
                  <DriverOnboarding />
                </PrivateRoute>
              }
            />
            <Route
              path="/driver/trip/:tripId"
              element={
                <PrivateRoute requiredRole="driver">
                  <ActiveTrip />
                </PrivateRoute>
              }
            />

            {/* Shipper Routes */}
            <Route
              path="/shipper/dashboard"
              element={
                <PrivateRoute requiredRole="shipper">
                  <ShipperDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/shipper/post-cargo"
              element={
                <PrivateRoute requiredRole="shipper">
                  <PostCargo />
                </PrivateRoute>
              }
            />

            {/* Profile Route */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
