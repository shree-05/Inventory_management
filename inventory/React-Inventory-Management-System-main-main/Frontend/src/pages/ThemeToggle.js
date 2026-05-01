import { useState, useEffect } from 'react';
import lightSwitch from '../assets/light.png';  // Light mode switch image
import darkSwitch from '../assets/dark.png';          // Dark mode switch image

function ThemeToggle() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

return (
  <div onClick={toggleTheme} className="cursor-pointer">
    {/* Switches between the images based on the current theme */}
    {theme === 'light' ? (
      <img src={lightSwitch} alt="Light Mode Toggle" className="w-12 h-10" />
    ) : (
      <img src={darkSwitch} alt="Dark Mode Toggle" className="w-12 h-10" />
    )}
  </div>
);
}
export default ThemeToggle;
