import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegistroPage.css";

function RegistroPage() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [ficha, setFicha] = useState("");
  const [rol, setRol] = useState("Aprendiz");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegistro = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !nombre ||
      !correo ||
      !ficha ||
      !rol ||
      !password ||
      !confirmPassword
    ) {
      alert("Por favor completa todos los campos.");
      return;
    }

    if (!correo.endsWith("@sena.edu.co")) {
      alert("Debes utilizar un correo institucional @sena.edu.co");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener mínimo 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    console.log("Registro:", {
      nombre,
      correo,
      ficha,
      rol,
      password,
    });

    alert("Cuenta creada correctamente.");

    navigate("/login");
  };

  return (
    <main className="registro-page">
      <div className="registro-background">
        <div className="registro-glow registro-green" />
        <div className="registro-glow registro-blue" />
      </div>

      <section className="registro-card">

        {/* HEADER */}
        <div className="registro-header">
          <div className="registro-icon">
            📝
          </div>

          <div>
            <h1>Registro de usuario</h1>
            <p>
              Crea tu cuenta para acceder al Portal SENA
            </p>
          </div>
        </div>

        <div className="registro-line" />

        {/* FORMULARIO */}
        <form onSubmit={handleRegistro}>

          {/* NOMBRE */}
          <div className="registro-group">
            <label htmlFor="nombre">
              Nombre completo
            </label>

            <input
              id="nombre"
              type="text"
              placeholder="Ej. Carlos Eduardo Mendoza"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          {/* CORREO */}
          <div className="registro-group">
            <label htmlFor="correo">
              Correo institucional
            </label>

            <input
              id="correo"
              type="email"
              placeholder="ej. carlos.mendoza@sena.edu.co"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          {/* FICHA + ROL */}
          <div className="registro-row">

            <div className="registro-group">
              <label htmlFor="ficha">
                Ficha SENA
              </label>

              <input
                id="ficha"
                type="text"
                placeholder="2879451"
                value={ficha}
                onChange={(e) => setFicha(e.target.value)}
              />
            </div>

            <div className="registro-group">
              <label htmlFor="rol">
                Rol solicitado
              </label>

              <select
                id="rol"
                value={rol}
                onChange={(e) => setRol(e.target.value)}
              >
                <option value="Aprendiz">
                  Aprendiz
                </option>

                <option value="Instructor">
                  Instructor
                </option>

                <option value="Admin">
                  Administrador
                </option>
              </select>
            </div>

          </div>

          {/* PASSWORD */}
          <div className="registro-group">
            <label htmlFor="password">
              Contraseña segura
            </label>

            <input
              id="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="registro-group">
            <label htmlFor="confirmPassword">
              Confirmar contraseña
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Repite tu contraseña"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />
          </div>

          {/* INFORMACIÓN */}
          <div className="registro-info">
            <span>ℹ️</span>

            <p>
              Utiliza tu correo institucional SENA.
              La cuenta será registrada con el rol seleccionado.
            </p>
          </div>

          {/* BOTONES */}
          <div className="registro-actions">

            <button
              type="button"
              className="registro-cancelar"
              onClick={() => navigate("/login")}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="registro-submit"
            >
              <span>✓</span>
              Crear cuenta
            </button>

          </div>

        </form>

        <footer className="registro-footer">
          <span>© 2026 Portal SENA</span>
          <span>•</span>
          <span>Sistema de gestión académica</span>
        </footer>

      </section>
    </main>
  );
}

export default RegistroPage;