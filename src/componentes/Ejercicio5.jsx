import { useState } from "react";

function Ejercicio5() {
  const [texto, setTexto] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault(); 
    if (texto.trim() === "") {
      alert("Escribe");
    } else {
      alert(`${texto}`);
    }
  };

  return (
    <form onSubmit={manejarEnvio}>
      <input
        type="text"
        placeholder="Escribe"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Mostrar </button>
    </form>
  );
}

export default Ejercicio5;