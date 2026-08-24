import "./TiqueteraPage.css";

interface Ticket {
  placa: string;
  prioridad: "Alta" | "Media" | "Baja";
  descripcion: string;
}

function TiqueteraPage() {
  const tickets: Ticket[] = [
    {
      placa: "SENA-1002",
      prioridad: "Alta",
      descripcion: "Falla en el teclado y puerto HDMI intermitente",
    },
    {
      placa: "SENA-1005",
      prioridad: "Media",
      descripcion: "Batería no retiene carga más de 30 minutos",
    },
  ];

  const handleReportar = () => {
    alert("Aquí podrás reportar una nueva incidencia.");
  };

  const handleResolver = (ticket: Ticket) => {
    alert(`Resolviendo ticket del equipo ${ticket.placa}`);
  };

  return (
    <main className="tiquetera-page">

      {/* ENCABEZADO */}

      <section className="tiquetera-title">

        <div>
          <h1>
            Mesa de Ayuda y Tiquetera de Fallas
          </h1>

          <p>
            Reportes de fallas técnicas e incidencias de hardware
          </p>
        </div>

        <button
          type="button"
          className="reportar-button"
          onClick={handleReportar}
        >
          🛠️ Reportar Incidencia
        </button>

      </section>

      <div className="tiquetera-divider" />

      {/* LISTA DE TICKETS */}

      <section className="tickets-container">

        {tickets.map((ticket) => (
          <article
            className="ticket-item"
            key={ticket.placa}
          >

            <div className="ticket-content">

              <div className="ticket-meta">

                <span className="ticket-placa">
                  {ticket.placa}
                </span>

                <span
                  className={`ticket-prioridad prioridad-${ticket.prioridad.toLowerCase()}`}
                >
                  Prioridad {ticket.prioridad}
                </span>

              </div>

              <p className="ticket-description">
                {ticket.descripcion}
              </p>

            </div>

            <button
              type="button"
              className="resolver-button"
              onClick={() => handleResolver(ticket)}
            >
              Resolver Ticket
            </button>

          </article>
        ))}

      </section>

    </main>
  );
}

export default TiqueteraPage;