import "./EquiposPage.css";

function EquiposPage() {
  const equipos = [
    {
      placa: "SENA-1001",
      equipo: "Lenovo ThinkPad L14 G3",
      especificacion: "16GB DDR4",
      estado: "Operativo",
    },
    {
      placa: "SENA-1002",
      equipo: "HP ProBook 440 G8",
      especificacion: "16GB DDR4",
      estado: "En Mantenimiento",
    },
    {
      placa: "SENA-1003",
      equipo: "Dell Latitude 3420",
      especificacion: "32GB DDR5",
      estado: "Operativo",
    },
    {
      placa: "SENA-1004",
      equipo: "Lenovo ThinkPad L14 G3",
      especificacion: "16GB DDR4",
      estado: "Operativo",
    },
    {
      placa: "SENA-1005",
      equipo: "ASUS ExpertBook P2",
      especificacion: "8GB DDR4",
      estado: "Operativo",
    },
  ];

  return (
    <div className="equipos-page">

      {/* ENCABEZADO */}

      <div className="equipos-heading">
        <h1>Inventario de Equipos de Cómputo</h1>

        <p>
          Control individualizado por Placa SENA e Interface `EquipoData`
        </p>
      </div>

      <div className="equipos-line" />

      {/* TABLA */}

      <div className="equipos-table-container">

        <table className="equipos-table">

          <thead>
            <tr>
              <th>Placa SENA</th>
              <th>Equipo / Modelo</th>
              <th>Especificación</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {equipos.map((equipo) => (
              <tr key={equipo.placa}>

                <td className="placa">
                  {equipo.placa}
                </td>

                <td className="modelo">
                  {equipo.equipo}
                </td>

                <td className="especificacion">
                  {equipo.especificacion}
                </td>

                <td>
                  <span
                    className={
                      equipo.estado === "Operativo"
                        ? "estado estado-operativo"
                        : "estado estado-mantenimiento"
                    }
                  >
                    {equipo.estado}
                  </span>
                </td>

                <td className="acciones">
                  Solo Operarios
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default EquiposPage;