import { useEffect, useState } from "react";

function Ejercicio14() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!respuesta.ok) {
          throw new Error("Error al obtener los datos");
        }
        const data = await respuesta.json();
        setUsuarios(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    fetchUsuarios();
  }, []);

  return (
    <>
      <h2>usuarios</h2>

      {cargando && <p>Cargando usuarios...</p>}

      {!cargando && !error && (
        <ul>
          {usuarios.map((usuario) => (
            <li key={usuario.id} style={{ marginBottom: "10px" }}>
              <strong>{usuario.name}</strong> ({usuario.username})<br />
              Email: {usuario.email}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default Ejercicio14