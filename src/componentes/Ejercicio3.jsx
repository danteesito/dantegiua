import { useState } from 'react'

function Ejercicio3() {
    const [valor, setValor] = useState(0)

    return (
        <>
        <div>
        <input 
        type="number"  
        value={valor}
        onChange={(e)=>setValor(e.target.value)}  
        />
        <p>multiplicado por dos es: {valor*2}</p>
        </div>
        </>
    );
}

export default Ejercicio3