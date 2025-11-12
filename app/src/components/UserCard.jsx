
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function UserCard() {
  const { theme } = useContext(ThemeContext);

  const cardStyle = {
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow:
      theme === "light"
        ? "0 2px 8px rgba(0, 0, 0, 0.2)"
        : "0 2px 8px rgba(255, 255, 255, 0.1)",
    transition: "all 0.3s ease",
  };

  return (
    <div style={cardStyle}>
      <h3>User: Jannat Sekhon</h3>
      <p>This card updates its theme automatically 🎨</p>
    </div>
  );
}

export default UserCard;
