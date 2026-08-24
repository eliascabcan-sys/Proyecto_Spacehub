import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="topbar">
      {/* Fila 1: marca + navegación */}
      <div className="topbar-row topbar-brand-row">
        <div className="brand-group">
          <span className="brand-badge">SENA SpaceHub</span>
          <span className="brand-sep">Centro de Gestión de Mercados, Logística y TI</span>
        </div>

        <nav className="topbar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav-pill ${isActive ? 'nav-pill-active' : ''}`}
          >
            📊 Dashboard
          </NavLink>
          <NavLink
            to="/inventario"
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            💻 Inventario (5)
          </NavLink>
          <NavLink to="/prestamos" className="nav-link">
            📄 Préstamos (3)
          </NavLink>
          <NavLink to="/ticketera" className="nav-link">
            🛠 Ticketera (2)
          </NavLink>
        </nav>
      </div>

      {/* Fila 2: usuario */}
      <div className="topbar-row topbar-user-row">
        <div className="user-chip">
          <span className="status-dot active" />
          <span className="user-name">Ana María Fajardo</span>
          <span className="role-badge">Aprendiz</span>
        </div>
        <a href="/login" className="logout-link">Salir</a>
      </div>

      {/* Fila 3: aviso de modo */}
      <div className="mode-banner">
        <span>
          🎓 Modo <strong>Aprendiz ADSO</strong> activo (Ficha: 2879451). Las solicitudes de
          préstamo autocompletan tus datos personales.
        </span>
        <a href="#" className="mode-switch-link">⚡ Cambiar a Operador/Admin</a>
      </div>
    </header>
  );
}