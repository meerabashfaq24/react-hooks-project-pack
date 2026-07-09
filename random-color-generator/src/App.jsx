import { useState } from "react";

function App() {
  const [color, setColor] = useState("#ffffff");

  const generateRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let newColor = "#";

    for (let i = 0; i < 6; i++) {
      newColor += letters[Math.floor(Math.random() * 16)];
    }

    setColor(newColor);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>{color}</h1>

      <button
        onClick={generateRandomColor}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Generate Color
      </button>
    </div>
  );
}

export default App;
