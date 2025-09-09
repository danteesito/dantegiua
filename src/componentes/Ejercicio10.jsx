import { useState } from "react";

function Ejercicio10() {
  const [precio, setPrecio] = useState([10,20,115,525,18]);
  const total = precio.reduce((acumulador, valorActual)=> acumulador + valorActual, 0);

  return (
    <>
    <div>
      <h2>Lista de precios</h2>
      <ul>
        {precio.map((precio, i) => (
          <li key={i}>${precio}</li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
    </div>
    </>
  );
}

export default Ejercicio10