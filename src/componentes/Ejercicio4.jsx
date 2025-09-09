import { useState } from "react";

const opcionesDeColor = [
    { nombre: "Turquesa", valor: "#40E0D0" },
    { nombre: "Coral", valor: "#FF7F50" },
    { nombre: "Magenta", valor: "#FF00FF" },
    { nombre: "Lima", valor: "#BFFF00" },
    { nombre: "Cian Oscuro", valor: "#008B8B" },
    { nombre: "Rosa Pastel", valor: "#FFB6C1" },
    { nombre: "Gris Pizarra", valor: "#708090" },
];

function Ejercicio4() {
  const [color, seleccionarColor] = useState(opcionesDeColor[0].valor);

  const cambiarColor = (evento) => {
    seleccionarColor(evento.target.value);
  };

  return (
    <div style={{ backgroundColor: color, padding: "20px", borderRadius: "10px" }}>
      <h2>Selecciona un color</h2>
      <select value={color} onChange={cambiarColor}>
        {opcionesDeColor.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.nombre}
          </option>
        ))}
      </select>
      <p style={{ marginTop: "10px" }}>Color actual: {color}</p>
    </div>
  );
}

export default Ejercicio4;
