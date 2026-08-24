import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout/MainLayout';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import EquiposPage from './pages/EquiposPage/EquiposPage';
import NuevoEquipoPage from './pages/NuevoEquipoPage/NuevoEquipoPage';
import DetalleEquipoPage from './pages/DetalleEquipoPage/DetalleEquipoPage';
import LoginPage from './pages/LoginPage/LoginPage';
import RegistroPage from './pages/RegistroPage/RegistroPage';
import TiqueteraPage from './pages/TiqueteraPage/TiqueteraPage';


export default function App() {
  return (
    <Routes>
      {/* Ruta Pública */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegistroPage />} />

      {/* Rutas Anidadas con Layout Principal (Acceso Directo Sin Protección) */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="inventario" element={<EquiposPage />} />
        <Route path="inventario/:placaSena" element={<DetalleEquipoPage />} />
        <Route path="inventario/nuevo" element={<NuevoEquipoPage />} />
        <Route path="tiquetera" element={<TiqueteraPage />} />
      </Route>
    </Routes>
  );
}
