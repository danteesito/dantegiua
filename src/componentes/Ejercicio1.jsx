import { useState } from 'react'

function Ejercicio1() {
    const [count, setCount] = useState(0)

    return (
        <>
        <div>
        <p>El contador: {count}</p>
        <button onClick={() => setCount((count) => count + 1)}>
        <p>sumar</p>
        </button>
        </div>
        </>
    );
}

export default Ejercicio1