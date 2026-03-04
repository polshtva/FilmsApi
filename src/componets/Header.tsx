import React from "react";
import { Link, NavLink } from "react-router-dom";
// import "./Header.css";

export default function Header() {
  // Пример счетчика избранного (можно подключить из контекста или Redux)
  const favoritesCount = 3; // Временное значение, замените на реальные данные

  return (
    <header className="header">
      <div className="header-container">
        {/* Логотип */}
        <Link to="/" className="logo">
          🎬 MovieFinder
        </Link>

        {/* Навигация */}
        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            end
          >
            Главная
          </NavLink>

          <NavLink
            to="/popular"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Популярное
          </NavLink>

          <NavLink
            to="/upcoming"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Ожидаемые
          </NavLink>
        </nav>

        {/* Поиск, избранное и профиль */}
        <div className="header-actions">
          <div className="search-box">
            <input
              type="text"
              placeholder="Поиск фильмов..."
              className="search-input"
            />
            <button className="search-button">🔍</button>
          </div>

          <NavLink to="/favorites" className="favorites-link">
            <span className="favorites-icon">❤️</span>
            {favoritesCount > 0 && (
              <span className="favorites-badge">{favoritesCount}</span>
            )}
          </NavLink>

          <div className="user-menu">
            <button className="user-button">👤</button>
          </div>
        </div>
      </div>
    </header>
  );
}
