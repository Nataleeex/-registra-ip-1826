import React from "react";

function GestionUsuarios() {
  const usuario = JSON.parse(localStorage.getItem("registraIpUsuario") || "null");
  if (!usuario || usuario.rol !== "Administrador") return <main className="dashboard-container"><p>Acceso restringido. Esta sección es exclusiva para Administradores.</p></main>;
  return (
    <main className="dashboard-container">
      <section className="dashboard-card">
        <h2>Gestión de usuarios</h2>
        <p>Panel de administración de usuarios de prueba de REGISTRA-IP.</p>
        <div className="dashboard-info">
          <p><strong>Usuario de la sesión:</strong> {usuario.nombre}</p>
          <p><strong>Correo:</strong> {usuario.correo}</p>
          <p><strong>Rol:</strong> {usuario.rol}</p>
        </div>
        <p>Los roles de prueba se asignan desde el formulario de registro para validar los permisos de Creador, Moderador y Administrador.</p>
      </section>
    </main>
  );
}

export default GestionUsuarios;