import React, { useState } from "react";


function Footer() {
  const footerStyle = {
    marginTop: "60px",
    backgroundColor: "#0078ff",
    color: "white",
    padding: "15px 0",
    borderRadius: "8px",
    fontSize: "14px",
    transition: "filter 0.3s ease",
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <footer
      style={{
        ...footerStyle,
        filter: isHovered ? "brightness(1.1)" : "brightness(1)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <p>© {new Date().getFullYear()} React Practice by Antony</p>
    </footer>
  );
}

export default Footer;
