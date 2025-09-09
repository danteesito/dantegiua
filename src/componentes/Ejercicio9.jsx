import { useState } from "react";

function Ejercicio9() {
    const frutas = [
        "Papaya",
        "Kiwi",
        "Granada",
        "Coco",
        "Guayaba",
        "Pitahaya",
        "Maracuyá",
        "Tamarindo",
        "Carambola"
    ];
    
    const [texto, setTexto] = useState("");
    const frutasFiltradas = frutas.filter(fruta =>
        fruta.toLowerCase().includes(texto.toLowerCase())
    );

    return (
        <>
        <div>
            <input
            type="text"
            placeholder="Escribe qué fruta buscas"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            />

            <ul>
            {frutasFiltradas.map((fruta, i) => (
              <li key={i}>{fruta}</li>
            ))}
            </ul>
        </div>
        </>
    );
}

export default Ejercicio9;
