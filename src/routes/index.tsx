import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from '../pages/Auth/Login';
import { Home } from '../pages/Auth/Home';
import { DashboardLayout } from '../modules';

const isAuthenticated = () => {
  const token = localStorage.getItem('access_token');
  return !!token;
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated() ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/dashboard"
          element={
            isAuthenticated() ? (
              <DashboardLayout>
                <Home />
              </DashboardLayout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
