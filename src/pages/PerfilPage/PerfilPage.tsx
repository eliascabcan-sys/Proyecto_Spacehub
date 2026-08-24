import { useState } from "react";
import assets from "../../assets/images.jpg";
import "./PerfilPage.css";

interface PerfilPageProps {
  ficha?: string;
  programa?: string;
  imagen?: string;
}

function PerfilPage({ ficha, programa, imagen }: PerfilPageProps) {

  const [mostrarFoto, setMostrarFoto] = useState<boolean>(true);

  return (
    <div className="contenedor">

      <div className="header">
        <span className="sena">SENA</span>
        <span>Ficha #3407169{ficha}</span>
        <span className="activo">● Activo</span>
      </div>

      {mostrarFoto && (
        <img
          src={imagen || assets}
          alt="Imagen"
          className="foto"
        />
      )}

      <h2 className="nombre">
        Alejandro
      </h2>

      <h3 className="rol">
        Aprendiz ADSO • Nivel Tecnólogo
      </h3>

      <h4 className="centro">
        Centro de Gestión de Mercados, Logística y Tecnologías de la Información
      </h4>

      <p className="programa">
        {programa}
      </p>


      <div className="datos">

        <p>
          Documento:
          <strong>CC 1.096.669.109</strong>
        </p>

        <p>
          Correo:
          <strong>Alejo@gmail.com</strong>
        </p>

      </div>


      <button onClick={() => setMostrarFoto(!mostrarFoto)}>
        👁️ {mostrarFoto ? "Ocultar" : "Mostrar"} Foto de Perfil
      </button>

    </div>
  );
}

export default PerfilPage;
