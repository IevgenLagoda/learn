import { useState } from "react";
import "./App.css";
import { Alert } from "./Alert";
import { PersonScore } from "./PersonScore";

function App() {
  const [count, setCount] = useState(0);
  const [showAlert, setShowAlert] = useState(false);

  return (
    <section id="center">
      {showAlert && (
        <Alert icon="⚠️" message="Alert" onClose={() => setShowAlert(false)}>
          We support only positive numbers. Please increase the count to avoid this alert.
        </Alert>
      )}
      <PersonScore />
      <button
        type="button"
        className="counter"
        onClick={() => {
          setShowAlert(false);
          setCount((count) => count + 1);
        }}
      >+</button>
      <span className="counter-text">Count: {count}</span>
      <button
        type="button"
        className="counter"
        onClick={() => {
          if (count === 0) {
            setShowAlert(true);
          }
          setCount((count) => (count > 0 ? count - 1 : 0));
        }}
      >-</button>
    </section>
  );
}

export default App;
