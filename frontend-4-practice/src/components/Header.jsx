import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a className="logo" href="#">
        <span>ÉLAIRE</span>
      </a>
      <button
        className="burger"
        type="button"
        aria-label="Открыть меню"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#">Услуги</a>
        <a href="#">Галерея</a>
        <a href="#">Команда</a>
        <a href="#">Отзывы</a>
        <a href="#">Контакты</a>
      </nav>
    </header>
  );
}
