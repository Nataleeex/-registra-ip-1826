import React, { useCallback, useEffect, useState } from "react";
import "./CentroNotificaciones.css";

function CentroNotificaciones({ correo }) {
  const [notificaciones, setNotificaciones] = useState([]);
  const [error, setError] = useState("");

  const consultar = useCallback(async () => {
    if (!correo) return;
    try {
      const respuesta = await fetch("https://registra-ip-server-1826.onrender.com/notificaciones?correo=" + encodeURIComponent(correo));
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.mensaje || "No se pudieron consultar las notificaciones.");
      setNotificaciones(Array.isArray(datos) ? datos : []);
      setError("");
    } catch (err) { setError(err.message); }
  }, [correo]);

  useEffect(() => {
    consultar();
    const intervalo = window.setInterval(consultar, 10000);
    return () => window.clearInterval(intervalo);
  }, [consultar]);

  const marcarLeida = async (id) => {
    try {
      const respuesta = await fetch("https://registra-ip-server-1826.onrender.com/notificaciones/" + encodeURIComponent(id) + "/leida", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo })
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.mensaje || "No se pudo actualizar la notificación.");
      await consultar();
    } catch (err) { setError(err.message); }
  };

  const pendientes = notificaciones.filter(item => !item.leida).length;

  return (
    <section className="centro-notificaciones" aria-label="Centro de notificaciones">
      <div className="centro-notificaciones-cabecera">
        <h3>Centro de notificaciones</h3>
        <span className="notificaciones-contador" aria-label={pendientes + " notificaciones sin leer"}>{pendientes}</span>
      </div>
      {error && <p role="alert">{error}</p>}
      {notificaciones.length === 0 ? <p>No tienes notificaciones por el momento.</p> : (
        <ul className="notificaciones-lista">
          {notificaciones.map(item => (
            <li key={item.id} className={item.leida ? "notificacion-leida" : "notificacion-pendiente"}>
              <div><strong>{item.titulo}</strong><p>{item.mensaje}</p><small>{new Date(item.fecha).toLocaleString("es-MX")}</small></div>
              {!item.leida && <button type="button" onClick={() => marcarLeida(item.id)}>Marcar como leída</button>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CentroNotificaciones;