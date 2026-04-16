import React, { useState, useEffect } from "react";

function App() {

  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    console.log("Chat iniciado");
  }, []);

  const enviarMensaje = () => {
    if (texto === "") return;

    setMensajes([...mensajes, texto]);
    setTexto("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Chat básico</h1>

      <div style={{
        border: "1px solid black",
        height: "200px",
        marginBottom: "10px",
        padding: "10px"
      }}>
        {mensajes.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={enviarMensaje}>Enviar</button>
    </div>
  );
}

export default App;
