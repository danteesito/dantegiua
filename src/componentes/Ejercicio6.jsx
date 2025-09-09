function Ejercicio6() {
    const nombres = ["marcos","manuel","misaia","mateo","milanesa","monica"];

    return (
        <>
        <div>
         <h2>nombres</h2>
        <ul>
        {nombres.map((nombre, i) => (
          <li key={i}>{nombre}</li>
        ))}
        </ul>
        </div>
        </>
    );
}

export default Ejercicio6