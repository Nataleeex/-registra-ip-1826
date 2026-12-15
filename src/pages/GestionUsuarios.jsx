import React, { useState } from "react";

function GestionUsuarios() {
  const sesion = JSON.parse(localStorage.getItem("registraIpUsuario") || "null");
  const [usuarios, setUsuarios] = useState(() => JSON.parse(localStorage.getItem("registraIpUsuarios") || "[]"));
  const [mensaje, setMensaje] = useState("");

  if (!sesion || sesion.rol !== "Administrador") return <main className="dashboard-container"><p>Acceso restringido. Esta sección es exclusiva para Administradores.</p></main>;

  const cambiarRol = (correo, rol) => {
    const actualizados = usuarios.map(usuario => usuario.correo === correo ? { ...usuario, rol } : usuario);
    setUsuarios(actualizados);
    localStorage.setItem("registraIpUsuarios", JSON.stringify(actualizados));
    setMensaje("Rol actualizado para " + correo + ".");
  };

  return (
    <main className="dashboard-container">
      <section className="dashboard-card">
        <h2>Gestión de usuarios</h2>
        <p>Administra los roles de las cuentas de prueba registradas en este navegador.</p>
        {mensaje && <p role="status">{mensaje}</p>}
        {usuarios.length === 0 ? <p>Aún no hay usuarios de prueba registrados.</p> : usuarios.map(usuario => (
          <div className="dashboard-info" key={usuario.correo}>
            <h4>{usuario.nombre}</h4>
            <p>{usuario.correo}</p>
            <label htmlFor={"rol-" + usuario.correo}>Rol</label>
            <select id={"rol-" + usuario.correo} value={usuario.rol || "Creador"} onChange={e => cambiarRol(usuario.correo, e.target.value)}>
              <option value="Creador">Creador</option>
              <option value="Moderador">Moderador</option>
              <option value="Administrador">Administrador</option>
            </select>
          </div>
        ))}
      </section>
    </main>
  );
}

export default GestionUsuarios;