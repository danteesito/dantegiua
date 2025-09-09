function Ejercicio7() {
    const productos = [
        { item: "libro", precio: "$25" },
        { item: "jean", precio: "$190" },
        { item: "celular", precio: "$1000" },
        { item: "funda", precio: "$32" },
        { item: "remera", precio: "$13" },
        { item: "caramelo", precio: "$3" },
    ];

    return (
        <>
        <div>
         <h2>productos</h2>

        <ul>
        {productos.map((producto, i) => (
          <li key={i}>
            {producto.item} - {producto.precio}
          </li>
        ))}
      </ul>
        </div>
        </>
    );
}

export default Ejercicio7