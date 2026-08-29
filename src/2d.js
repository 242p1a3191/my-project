import React, { useState } from "react";

function Message() {
  return <p>This is a conditionally rendered component!</p>;
}

function App() {
  const [show, setShow] = useState(false);

  const toggleMessage = () => {
    setShow(!show);
  };

  return (
    <div className="App">
      <h2>Conditional Rendering Example</h2>

      <button onClick={toggleMessage}>
        {show ? "Hide Message" : "Show Message"}
      </button>

      {show && <Message />}
    </div>
  );
}

export default App;