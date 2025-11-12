import { useContext} from 'react'
import {ThemeContext} from "./components/ThemeContext";
import UserCard from "./components/UserCard";

function App() {
  const {theme, toggleTheme} = useContext(ThemeContext);

  const appStyle = {
    backgroundColor: theme === "light" ? "#f8f8f8" : "#1e1e1e",
    color: theme === "light" ? "#1e1e1e" : "#f8f8f8",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <h1>React Theme Switcher</h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          backgroundColor: theme === "light" ? "#333" : "#f8f8f8",
          color: theme === "light" ? "#f8f8f8" : "#333",
          transition: "all 0.3s ease",
        }}
      >
        Toggle Theme ({theme === "light" ? "🌙 Dark Mode" : "🌞 Light Mode"})
      </button>
      
      {/* 3️⃣ Child component that also uses theme */}
      <UserCard />
    </div>
  );
  }   
  
export default App
