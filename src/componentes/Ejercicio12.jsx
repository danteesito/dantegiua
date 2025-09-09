import { useState } from "react";

function Tarea({ tarea, onEliminar, onCompletar }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: "5px 0" }}>
      <span
        style={{
          textDecoration: tarea.completada ? "line-through" : "none",
        }}
      >
        {tarea.titulo}
      </span>
      <div>
        {!tarea.completada && (
          <button onClick={() => onCompletar(tarea.id)}>lista</button>
        )}
        <button onClick={() => onEliminar(tarea.id)}>borrar</button>
      </div>
    </div>
  );
}

function Ejercicio12() {
  const [titulo, setTitulo] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    if (titulo.trim() === "") return;
    const nuevaTarea = {
      id: Date.now(),
      titulo: titulo,
      completada: false
    };
    setTareas([...tareas, nuevaTarea]);
    setTitulo("");
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const completarTarea = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: true } : t
      )
    );
  };

  const tareasPendientes = tareas.filter((t) => !t.completada);
  const tareasCompletadas = tareas.filter((t) => t.completada);

  const totalCompletadas = tareas.reduce(
    (acc, t) => (t.completada ? acc + 1 : acc),
    0
  );

  return (
    <>
      <h2>App de Tareas</h2>

      <input
        type="text"
        placeholder="Escribe una tarea"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <button onClick={agregarTarea}>Agregar</button>

      <p>Total: {tareas.length} | Completadas: {totalCompletadas}</p>

      <h3>Pendientes</h3>
      {tareasPendientes.length === 0 ? (
        <p>No hay tareas pendientes</p>
      ) : (
        tareasPendientes.map((t) => (
          <Tarea
            key={t.id}
            tarea={t}
            onEliminar={eliminarTarea}
            onCompletar={completarTarea}
          />
        ))
      )}

      <h3>Completadas</h3>
      {tareasCompletadas.length === 0 ? (
        <p>No hay tareas completadas</p>
      ) : (
        tareasCompletadas.map((t) => (
          <Tarea
            key={t.id}
            tarea={t}
            onEliminar={eliminarTarea}
            onCompletar={completarTarea}
          />
        ))
      )}
    </>
  );
}

export default Ejercicio12