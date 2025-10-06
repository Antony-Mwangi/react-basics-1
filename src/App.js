import { useState } from "react";
import Greeting from "./Greetings";
import Footer from "./Footer";

function App() {
  const [isHovered, setIsHovered] = useState(false);

  const appStyle = {
    textAlign: "center",
    backgroundColor: "#f4f7fb",
    minHeight: "100vh",
    padding: "50px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: isHovered
      ? "0 10px 20px rgba(0, 0, 0, 0.15)"
      : "0 4px 10px rgba(0, 0, 0, 0.1)",
    maxWidth: "500px",
    margin: "40px auto",
    padding: "30px",
    transition: "all 0.3s ease",
    transform: isHovered ? "translateY(-6px)" : "translateY(0)",
  };

  const buttonStyle = {
    backgroundColor: "#0078ff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "20px",
    fontSize: "16px",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  };

  const buttonHoverStyle = {
    ...buttonStyle,
    backgroundColor: "#005ed1",
    transform: "scale(1.05)",
  };

  const [isButtonHovered, setIsButtonHovered] = useState(false);

  return (
    <div style={appStyle}>
      <div
        style={cardStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h1 style={{ color: "#0078ff" }}>React Practice Project </h1>
        <Greeting />
        <button
          style={isButtonHovered ? buttonHoverStyle : buttonStyle}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
          onClick={() => alert("Keep going, Antony! 🚀")}
        >
          Click Me
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default App;
