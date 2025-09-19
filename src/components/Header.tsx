import "../styles/header.css";
import logoPng from "../assets/logo_red.png";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo + Nombre */}
        <div className="header-brand">
          <img src={logoPng} alt="Logo" className="header-logo" />
          <h1>Red Social</h1>
        </div>

        {/* Menú de navegación */}
        <nav className="header-nav">
          <a href="/dashboard">Inicio</a>
          <a href="#">Amigos</a>
          <a href="#">Publicaciones</a>
          <a href="#">Perfil</a>
          <a href="/login" className="logout">Salir</a>
        </nav>
      </div>
    </header>
  );
}
