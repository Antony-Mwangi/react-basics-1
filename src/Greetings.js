function Greetings() {
  const greetingStyle = {
    color: "#333",
    lineHeight: "1.6",
    fontSize: "18px",
    marginTop: "15px",
  };

  const emojiStyle = {
    fontSize: "40px",
    marginBottom: "10px",
  };

  return (
    <div>
      <div style={emojiStyle}>👋</div>
      <h2 style={{ color: "#444" }}>Hello, Antony!</h2>
      <p style={greetingStyle}>
        Welcome to your first React component. You're doing great so far! 
      </p>
    </div>
  );
}

export default Greetings;
