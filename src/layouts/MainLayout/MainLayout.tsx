import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";

function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Si posteriormente usas autenticación real,
    // aquí puedes limpiar el token/sesión.
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="main-layout">

      {/* HEADER */}
      <header className="main-header">

        <div className="main-brand">
          <span>SENA SpaceHub</span>

          <small>
            Centro de Gestión de Mercados, Logística y TI
          </small>
        </div>

        <nav className="main-nav">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📊 Dashboard
          </NavLink>

          <NavLink
            to="/inventario"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            💻 Inventario (5)
          </NavLink>

          <NavLink
            to="/inventario/nuevo"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📋 Préstamos (3)
          </NavLink>

          <NavLink
            to="/tiquetera"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            🛠️ Tiquetera (2)
          </NavLink>

        </nav>

      </header>


      {/* USUARIO */}
      <div className="user-bar">

        <div className="user-info">

          <span className="user-status" />

          <strong>
            Ana María Fajardo
          </strong>

          <span className="user-role">
            Aprendiz
          </span>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Salir
          </button>

        </div>

      </div>


      {/* MODO APRENDIZ */}
      <div className="mode-bar">

        <div className="mode-message">
          <span>🧑‍🎓</span>

          <span>
            Modo Aprendiz ADSO activo (Ficha: 2879451).
            Las solicitudes de préstamo autocompletan tus datos personales.
          </span>
        </div>

        <button
          type="button"
          className="change-mode"
        >
          ⚡ Cambiar a Operador/Admin
        </button>

      </div>


      {/* CONTENIDO DE CADA PÁGINA */}
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}

export default MainLayout;