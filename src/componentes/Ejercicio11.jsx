import { useState } from "react";

function Ejercicio11() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h2>Formulario controlado</h2>
      
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="email"
        placeholder="Escribe tu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Email:</strong> {email}</p>
      </div>
    </div>
  );
}

export default Ejercicio11