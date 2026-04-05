import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import DriverDashboard from './pages/DriverDashboard';
import HostDashboard from './pages/HostDashboard';
import Booking from './pages/Booking';
import UserDashboard from './pages/UserDashboard';
import Verification from './pages/Verification';
import DigilockerCallback from './pages/DigilockerCallback';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedDriverRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAppContext();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role === 'driver' && !user.isVerified) {
    return <Navigate to="/verification" replace />;
  }
  return <>{children}</>;
};

const ProtectedAdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAppContext();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return <>{children}</>;
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <main style={{ overflowY: 'auto', minHeight: 'calc(100vh - 64px)' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/verification" element={<Verification />} />
              <Route path="/driver" element={
                <ProtectedDriverRoute>
                  <DriverDashboard />
                </ProtectedDriverRoute>
              } />
              <Route path="/host" element={<HostDashboard />} />
              <Route path="/book/:id" element={
                <ProtectedDriverRoute>
                  <Booking />
                </ProtectedDriverRoute>
              } />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/dashboard/:section" element={<UserDashboard />} />
              <Route path="/digilocker-callback" element={<DigilockerCallback />} />
              <Route path="/admin" element={
                <ProtectedAdminRoute>
                  <AdminDashboard />
                </ProtectedAdminRoute>
              } />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
