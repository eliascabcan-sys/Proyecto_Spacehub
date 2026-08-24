import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Por favor completa todos los campos.");
      return;
    }

    console.log("Intentando iniciar sesión:", {
      email,
      password,
    });

    navigate("/");

    // Aquí conectarás posteriormente tu AuthContext / JWT
  };

  return (
    <main className="login-page">
      <div className="login-background">
        <div className="glow glow-green" />
        <div className="glow glow-blue" />
      </div>

      <section className="login-card">

        {/* TÍTULO */}
        <div className="login-title">
          <h1>Inicio de sesión</h1>

          <p>
            Ingresa tus credenciales institucionales para continuar
          </p>
        </div>

        <div className="header-line" />

        {/* FORMULARIO */}
        <form onSubmit={handleLogin}>

          {/* CORREO */}
          <div className="form-group">
            <label htmlFor="email">
              Correo institucional
            </label>

            <div className="input-wrapper">
              <span>✉</span>

              <input
                id="email"
                type="email"
                placeholder="usuario@sena.edu.co"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* CONTRASEÑA */}
          <div className="form-group">
            <label htmlFor="password">
              Contraseña
            </label>

            <div className="input-wrapper">
              <span>🔒</span>

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Mostrar contraseña"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* OPCIONES */}
          <div className="login-options">

            <label className="remember">
              <input type="checkbox" />
              <span>Recordarme</span>
            </label>

            <button
              type="button"
              className="forgot-password"
            >
              ¿Olvidaste tu contraseña?
            </button>

          </div>

          {/* AUTENTICAR */}
          <button
            className="login-button"
            type="submit"
          >
            <span>🔐</span>
            Autenticar
            <span>→</span>
          </button>

        </form>

        {/* REGISTRO */}
        <div className="register-box">

          <div>
            <strong>¿No tienes una cuenta?</strong>

            <span>
              Regístrate para acceder al sistema.
            </span>
          </div>

          <button
            type="button"
            className="register-button"
            onClick={() => navigate("/registro")}
          >
            Crear cuenta
          </button>

        </div>

        {/* FOOTER */}
        <footer className="login-footer">
          <span>© 2026 Portal SENA</span>
          <span>•</span>
          <span>Sistema de gestión académica</span>
        </footer>

      </section>
    </main>
  );
}

export default LoginPage;