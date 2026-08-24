import './SenaHeader.css';
import { useState } from 'react';

function SenaHeader() {
  //Paso 1. Definir estado
  const [usuarioActivo, setUsuarioActivo] = useState<boolean>(true);
  return (
    <header className="sena-header">
      <div className="header-brand">
        <span className="logo-badge">SENA</span>
        <div>
          <h1 className="header-title">Portal del Aprendiz ADSO</h1>
          <p className="header-sub">Centro de Gestión de Mercados, Logística y Tecnologías de la Información</p>
        </div>
      </div>
      <div className="user-status-btn" onClick={() => setUsuarioActivo(!usuarioActivo)}>
        <span className={`status-dot ${usuarioActivo ? 'active' : 'inactive'}`}></span>
        <span className="user-name">Carlos Mendoza ({usuarioActivo ? 'Activo' : 'Ausente'})</span>
        <span className="arrow-icon">▼</span>
      </div>
    </header>
  );
}
export default SenaHeader;
