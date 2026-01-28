import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import RequireAuth from './components/RequireAuth';

import SupplierDashboard from './pages/SupplierDashboard';
import TransporterDashboard from './pages/TransporterDashboard';
import BuilderDashboard from './pages/BuilderDashboard';
import RegulatorDashboard from './pages/RegulatorDashboard';
import MaterialDetail from './pages/MaterialDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route path="/supplier" element={
        <RequireAuth allowedRoles={['Supplier']}>
          <SupplierDashboard />
        </RequireAuth>
      } />

      <Route path="/transporter" element={
        <RequireAuth allowedRoles={['Transporter']}>
          <TransporterDashboard />
        </RequireAuth>
      } />

      <Route path="/builder" element={
        <RequireAuth allowedRoles={['Builder']}>
          <BuilderDashboard />
        </RequireAuth>
      } />

      <Route path="/regulator" element={
        <RequireAuth allowedRoles={['Regulator']}>
          <RegulatorDashboard />
        </RequireAuth>
      } />

      {/* Shared Detail Page */}
      <Route path="/material/:id" element={
        <RequireAuth allowedRoles={['Supplier', 'Transporter', 'Builder', 'Regulator']}>
          <MaterialDetail />
        </RequireAuth>
      } />

    </Routes>
  );
}

export default App;
