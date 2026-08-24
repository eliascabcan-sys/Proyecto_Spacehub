import "./NuevoEquipoPage.css";

function NuevoEquipoPage() {
  const prestamos = [
    {
      ficha: "2879451",
      nombre: "Ana María Fajardo",
      equipo: "SENA-1001",
      hora: "08:00 AM",
    },
    {
      ficha: "2879451",
      nombre: "Carlos Mendoza",
      equipo: "SENA-1003",
      hora: "09:30 AM",
    },
    {
      ficha: "2879432",
      nombre: "Jennifer Andrea",
      equipo: "SENA-1004",
      hora: "10:15 AM",
    },
  ];

  const registrarDevolucion = (nombre: string) => {
    alert(`Devolución registrada para ${nombre}`);
  };

  return (
    <main className="prestamos-page">

      {/* ENCABEZADO */}

      <div className="prestamos-header">

        <div>
          <h1>Gestión de Solicitudes de Préstamo</h1>

          <p>
            Control de entregas y devoluciones para aprendices e instructores
          </p>
        </div>

        <button className="solicitar-prestamo">
          📋 Solicitar Préstamo de Equipo
        </button>

      </div>

      <div className="prestamos-divider" />

      {/* TARJETAS */}

      <div className="prestamos-grid">

        {prestamos.map((prestamo, index) => (

          <article
            className="prestamo-card"
            key={index}
          >

            <div className="prestamo-top">

              <span className="prestamo-ficha">
                Ficha #{prestamo.ficha}
              </span>

              <span className="prestamo-hora">
                {prestamo.hora}
              </span>

            </div>

            <h2>
              {prestamo.nombre}
            </h2>

            <p className="prestamo-equipo">
              Equipo:
              <span>{prestamo.equipo}</span>
            </p>

            <button
              className="devolucion-button"
              onClick={() =>
                registrarDevolucion(prestamo.nombre)
              }
            >
              ☑ Registrar Devolución
            </button>

          </article>

        ))}

      </div>

    </main>
  );
}

export default NuevoEquipoPage;