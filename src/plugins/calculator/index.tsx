import { useState } from "react";

export default function CalculatorPlugin() {
    const [result, setResult] = useState(0);
    return (
        <div style={{ border: "1px solid #ccc", padding: 10 }}>
            <h3>🧮 Calculator</h3>
            <button onClick={() => setResult(result + 1)}>+</button>
            <span style={{ margin: "0 10px" }}>{result}</span>
            <button onClick={() => setResult(result - 1)}>-</button>
        </div>
    );
}
