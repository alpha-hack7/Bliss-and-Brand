import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../context/useTheme";
import "./css/theme.css";
export const Theme = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div onClick={toggleTheme} className="theme-toggle">
      {theme === "light" ? (
        <FiMoon size={20} />
      ) : (
        <FiSun size={20} color="yellow" />
      )}
    </div>
  );
};
