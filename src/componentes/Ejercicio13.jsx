import { useState } from "react";

function Item({ producto, onEliminar, onComprar }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: "5px 0" }}>
      <span
        style={{
          textDecoration: producto.comprado ? "line-through" : "none",
        }}
      >
        {producto.nombre} - ${producto.precio.toFixed(2)} ({producto.categoria})
      </span>
      <div>
        {!producto.comprado && (
          <button onClick={() => onComprar(producto.id)}>Comprar</button>
        )}
        <button onClick={() => onEliminar(producto.id)}>Eliminar</button>
      </div>
    </div>
  );
}

function Ejercicio13() {
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    categoria: ""
  });
  const [productos, setProductos] = useState([]);

  const categorias = ["Lácteos", "Carnes", "Verduras", "Frutas", "Bebidas"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const agregarProducto = (e) => {
    e.preventDefault();
    if (formData.nombre.trim() === "" || formData.precio === "" || formData.categoria === "") return;

    const nuevoProducto = {
      id: Date.now(),
      nombre: formData.nombre,
      precio: parseFloat(formData.precio),
      categoria: formData.categoria,
      comprado: false
    };

    setProductos([...productos, nuevoProducto]);
    setFormData({ nombre: "", precio: "", categoria: "" });
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter((p) => p.id !== id));
  };

  const marcarComoComprado = (id) => {
    setProductos(
      productos.map((p) =>
        p.id === id ? { ...p, comprado: true } : p
      )
    );
  };

  const productosPendientes = productos.filter((p) => !p.comprado);
  const productosComprados = productos.filter((p) => p.comprado);

  return (
    <>
      <h2>Lista de Supermercado</h2>

      <form onSubmit={agregarProducto}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre del producto"
          value={formData.nombre}
          onChange={handleChange}
        />
        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={formData.precio}
          onChange={handleChange}
          step="0.01"
        />
        <select
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
        >
          <option value="">Selecciona una categoría</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button type="submit">Agregar</button>
      </form>

      <h3>Pendientes</h3>
      {productosPendientes.length === 0 ? (
        <p>No hay productos pendientes</p>
      ) : (
        productosPendientes.map((p) => (
          <Item
            key={p.id}
            producto={p}
            onEliminar={eliminarProducto}
            onComprar={marcarComoComprado}
          />
        ))
      )}

      <h3>Comprados</h3>
      {productosComprados.length === 0 ? (
        <p>No hay productos comprados</p>
      ) : (
        productosComprados.map((p) => (
          <Item
            key={p.id}
            producto={p}
            onEliminar={eliminarProducto}
            onComprar={marcarComoComprado}
          />
        ))
      )}
    </>
  );
}

export default Ejercicio13