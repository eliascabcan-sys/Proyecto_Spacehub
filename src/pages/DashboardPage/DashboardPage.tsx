import './DashboardPage.css';

const laboratorios = [
  { nombre: 'Ambiente 301 - Desarrollo Web (ADSO)', porcentaje: 90, color: '#39A900' },
  { nombre: 'Ambiente 302 - Redes y Bases de Datos', porcentaje: 75, color: '#38bdf8' },
  { nombre: 'Ambiente 303 - Mantenimiento Hardware', porcentaje: 40, color: '#fbbf24' },
];

const diasSemana = [
  { dia: 'Lun', valor: 20 },
  { dia: 'Mar', valor: 35 },
  { dia: 'Mié', valor: 70 },
  { dia: 'Jue', valor: 30 },
  { dia: 'Vie', valor: 15 },
];

function DashboardPage() {
  const totalEquipos = 12;
  const operativos = 10;
  const mantenimiento = 2;
  const porcentajeOperativos = (operativos / totalEquipos) * 100;

  return (
    <div className="dash-container">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Panel Principal de Ambientes y Tecnología</h1>
          <p className="dash-sub">Indicadores en tiempo real de laboratorios de cómputo</p>
        </div>
        <span className="status-pill">
          <span className="status-pill-dot" /> Estado del Sistema: Óptimo
        </span>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">TOTAL EQUIPOS CÓMPUTO</p>
          <p className="stat-value">5</p>
          <p className="stat-detail"><span className="dot dot-green" /> 10 Operativos / 2 Mantenimiento</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">PRÉSTAMOS ACTIVOS</p>
          <p className="stat-value stat-value-green">3</p>
          <p className="stat-detail">En uso por aprendices ADSO</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">OCUPACIÓN AMBIENTES</p>
          <p className="stat-value stat-value-blue">85%</p>
          <p className="stat-detail stat-detail-blue">Laboratorios 301 y 302 activos</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">INCIDENCIAS DE HARDWARE</p>
          <p className="stat-value stat-value-orange">2</p>
          <p className="stat-detail stat-detail-orange">1 Prioridad Alta / 1 Media</p>
        </div>
      </div>

      {/* Paneles inferiores */}
      <div className="panels-grid">
        <div className="panel">
          <div className="panel-header">
            <span>✅ TASA DE OCUPACIÓN POR LABORATORIO</span>
            <span className="panel-tag">EN TIEMPO REAL</span>
          </div>

          <div className="lab-list">
            {laboratorios.map((lab) => (
              <div className="lab-row" key={lab.nombre}>
                <div className="lab-row-top">
                  <span className="lab-name">{lab.nombre}</span>
                  <span className="lab-percent" style={{ color: lab.color }}>{lab.porcentaje}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${lab.porcentaje}%`, backgroundColor: lab.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <span>📊 DISTRIBUCIÓN DE ESTADO E HISTORIAL</span>
            <span className="panel-tag">SEMANA ACTUAL</span>
          </div>

          <div className="donut-section">
            <div
              className="donut"
              style={{
                background: `conic-gradient(#39A900 0% ${porcentajeOperativos}%, #fbbf24 ${porcentajeOperativos}% 100%)`,
              }}
            >
              <div className="donut-hole">
                <span className="donut-number">{totalEquipos}</span>
                <span className="donut-caption">EQUIPOS</span>
              </div>
            </div>

            <div className="weekly-box">
              <p className="weekly-title">Préstamos Semanales:</p>
              <div className="weekly-bars">
                {diasSemana.map((d) => (
                  <div className="weekly-bar-col" key={d.dia}>
                    <div
                      className={`weekly-bar ${d.dia === 'Mié' ? 'weekly-bar-active' : ''}`}
                      style={{ height: `${d.valor}%` }}
                    />
                    <span className="weekly-day">{d.dia}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="donut-legend">
            <span><span className="dot dot-green" /> Operativos ({operativos})</span>
            <span><span className="dot dot-orange" /> Mantenimiento ({mantenimiento})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;