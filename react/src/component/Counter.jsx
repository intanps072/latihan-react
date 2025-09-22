import { useState } from "react";

const Counter = () => {

    const [count, setCount] = useState(0);
    const handleDecrement = () => {
        setCount(count - 1);
    }
    const handleIncrement = () => {
        setCount(count + 1);
    }
    const handleResetCounter = () => {
        setCount (0);
    }

    return (
    <div style={{
        display : "flex",
        gap : "16px",
    }}>
        <button onClick={handleResetCounter}>Kurang</button>
        <p>{count}</p>
        <button onClick={handleResetCounter}>Tambah</button>
        <button onClick={handleResetCounter}>RESET</button>
    </div>
)

}

export default Counter;