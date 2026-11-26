import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Detail from './pages/Detail';

import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/materials" element={<Dashboard />} />
          <Route path="/materials/:id" element={<Detail />} />
        </Route>

      </Route>
  
      <Route
        path="/"
        element={<Navigate to="/materials" replace />}
      />

      <Route path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}