import React from "react";
import { Link, useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();
  const usuario = JSON.parse(localStorage.getItem("registraIpUsuario") || "null");
  const usuarioRegistrado = Boolean(usuario);
  const rol = usuario?.rol || "Creador";

  const rutaInicio = usuarioRegistrado ? "/dashboard" : "/";
  const rutaRegistro = usuarioRegistrado ? "/registrar-obra" : "/";

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <Link to={rutaInicio} className="brand" aria-label="REGISTRA-IP, ir al inicio">
            <div className="brand-icon">R</div>
            <div className="brand-text">
              <h1>REGISTRA-IP</h1>
              <p>Plataforma de creadores</p>
            </div>
          </Link>

          <nav className="navigation" aria-label="Navegación principal">
            <Link
              to={rutaInicio}
              className={location.pathname === "/" || location.pathname === "/dashboard" ? "nav-link nav-link-activo" : "nav-link"}
            >
              Inicio
            </Link>
            <Link
              to={rutaRegistro}
              className={location.pathname === "/registrar-obra" ? "nav-link nav-link-activo" : "nav-link"}
            >
              Registro
            </Link>

            {usuarioRegistrado && (
              <Link
                to="/casos"
                className={location.pathname === "/casos" ? "nav-link nav-link-activo" : "nav-link"}
              >
                Casos
              </Link>
            )}

            {usuarioRegistrado && (
              <Link
                to="/galeria"
                className={location.pathname === "/galeria" ? "nav-link nav-link-activo" : "nav-link"}
              >
                Galería
              </Link>
            )}

            {rol === "Administrador" && (
              <Link to="/usuarios" className={location.pathname === "/usuarios" ? "nav-link nav-link-activo" : "nav-link"}>
                Gestionar usuarios
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <p>REGISTRA-IP © 2026 | Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Layout;
