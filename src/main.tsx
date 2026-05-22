import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Reservations from './pages/Reservations';
import ReservationForm from './pages/ReservationForm';
import './style.css';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  return token ? <>{children}</> : <Navigate to="/login" />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><Reservations /></PrivateRoute>} />
        <Route path="/reservations/new" element={<PrivateRoute><ReservationForm /></PrivateRoute>} />
        <Route path="/reservations/:id" element={<PrivateRoute><ReservationForm /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
