import { useState } from "react";
import "./App.css";
import { Alert } from "./Alert";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Alert icon="ℹ️" message="Info" >We're doing great!</Alert>
      <Alert icon="⚠️" message="Alert" onClose={() => alert("Alert closed!")}>
        This is an alert message!
      </Alert>
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          +
        </button>
        <span className="counter-text">Count: {count}</span>
           <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count > 0 ? count - 1: 0)}
        >
          -
        </button>
      </section>

      <div className="ticks"></div>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
