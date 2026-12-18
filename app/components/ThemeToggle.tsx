"use client";

import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  function toggle() {
    const light = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // Keep the current page usable when storage is disabled.
    }
  }

  return (
    <button onClick={toggle} className="theme p-2 text-text hover:text-primary" aria-label="Toggle color theme">
      <FiSun size={19} />
      <FiMoon size={19} />
    </button>
  );
}
