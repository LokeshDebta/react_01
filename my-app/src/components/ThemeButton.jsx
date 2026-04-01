import { useState } from "react";
import styles from "./ThemeButton.module.css";

function ThemeButton() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className={`${styles.base} ${styles[theme]}`}
    >
      {theme === "light" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

export default ThemeButton;