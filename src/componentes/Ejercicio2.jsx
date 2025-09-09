import { useState } from 'react'

function Ejercicio2() {
    const [texto, setTexto] = useState("")
    const [mostrar, setMostrar] = useState("")

    return (
        <>
        <div>
        <input 
        placeholder="Escribe algo"
        type="text" 
        value={texto}
        onChange={(e)=> setTexto(e.target.value)}
        />

        <button onClick={() => setMostrar(texto) }>
        <p>mostrar</p>
        </button>

        <p>{mostrar}</p>
        </div>
        </>
    );
}

export default Ejercicio2