import { useState } from 'react'
import './App.css'



export default function MyApp() {
      const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

  return (
    <div>
      <h1>Contadores que se actualizan separadamente</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) {

    return (
        <button onClick={onClick}>
            Hiciste click { count } veces
        </button>
    );
}