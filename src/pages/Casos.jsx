import React, { useCallback, useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useNavigate } from "react-router-dom";
import "./Casos.css";

const ESTADOS = ["Reportado", "En revisión", "Resuelto"];

function tiempoEnEstado(caso) {
    const inicio = new Date(caso.fechaEstado || caso.fechaReporte).getTime();
    const diferencia = Math.max(0, Date.now() - inicio);
    const minutos = Math.floor(diferencia / 60000);
    const dias = Math.floor(minutos / 1440);
    const horas = Math.floor((minutos % 1440) / 60);
    const restantes = minutos % 60;

    if (dias > 0) return `${dias} d ${horas} h en este estado`;
    if (horas > 0) return `${horas} h ${restantes} min en este estado`;
    return `${restantes} min en este estado`;
}

function Casos() {
    const navigate = useNavigate();
    const usuario = JSON.parse(localStorage.getItem("registraIpUsuario") || "null");
    const rol = usuario?.rol || "Creador";
    const puedeGestionar = rol === "Moderador" || rol === "Administrador";
    const correoUsuario = usuario?.correo || "";
    const [casos, setCasos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const consultarCasos = useCallback(async () => {
        try {
            setError("");
            const respuesta = await fetch("https://registra-ip-server-1826.onrender.com/casos");
            const datos = await respuesta.json();
            if (!respuesta.ok) throw new Error(datos.mensaje || "No se pudieron consultar los casos.");
            setCasos(Array.isArray(datos) ? (puedeGestionar ? datos : datos.filter(caso => caso.correoCreador === correoUsuario)) : []);
        } catch (err) {
            setError(err.message || "No fue posible conectar con el servidor.");
        } finally {
            setCargando(false);
        }
    }, [puedeGestionar, correoUsuario]);

    useEffect(() => {
        consultarCasos();
    }, [consultarCasos]);

    const alArrastrarTerminar = async (resultado) => {
        const { destination, source, draggableId } = resultado;
        if (!destination || destination.droppableId === source.droppableId) return;

        const caso = casos.find(item => item.folio === draggableId);
        if (!caso) return;

        const estadoNuevo = destination.droppableId;
        try {
            const respuesta = await fetch(
                `https://registra-ip-server-1826.onrender.com/casos/${encodeURIComponent(draggableId)}/estado`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json", "x-rol": rol },
                    body: JSON.stringify({ estado: estadoNuevo })
                }
            );
            const datos = await respuesta.json();
            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "No se pudo cambiar el estado.");
            }
            await consultarCasos();
        } catch (err) {
            window.alert(err.message);
            await consultarCasos();
        }
    };

    if (cargando) {
        return <main className="casos-contenedor"><p role="status">Cargando expedientes...</p></main>;
    }

    return (
        <main className="casos-contenedor">
            <button className="casos-volver" type="button" onClick={() => navigate("/dashboard")}>
                ← Volver al inicio
            </button>

            <header className="casos-encabezado">
                <span>REGISTRA-IP · PRÁCTICA 07</span>
                <h1>Expedientes de casos</h1>
                <p>Da seguimiento a los reportes de posibles coincidencias entre obras.</p>
                <p className="casos-permiso">Sesión: {usuario?.nombre || "Usuario"} · Rol: <strong>{rol}</strong>{!puedeGestionar && " · Modo de solo lectura"}</p>
            </header>

            {error && <div className="casos-error" role="alert">{error}</div>}

            <DragDropContext onDragEnd={alArrastrarTerminar}>
                <section className="casos-tablero">
                    {ESTADOS.map((estado) => {
                        const casosColumna = casos.filter(caso => caso.estado === estado);
                        return (
                            <div className="casos-columna" key={estado}>
                                <div className="casos-columna-titulo">
                                    <h2>{estado}</h2>
                                    <span>{casosColumna.length}</span>
                                </div>

                                <Droppable droppableId={estado}>
                                    {(provided, snapshot) => (
                                        <div
                                            className={`casos-lista ${snapshot.isDraggingOver ? "casos-lista-activa" : ""}`}
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                        >
                                            {casosColumna.map((caso, index) => (
                                                <Draggable key={caso.folio} draggableId={caso.folio} index={index} isDragDisabled={!puedeGestionar}>
                                                    {(dragProvided, dragSnapshot) => (
                                                        <article
                                                            className={`caso-tarjeta ${dragSnapshot.isDragging ? "caso-tarjeta-arrastrando" : ""}`}
                                                            ref={dragProvided.innerRef}
                                                            {...dragProvided.draggableProps}
                                                            {...dragProvided.dragHandleProps}
                                                        >
                                                            <div className="caso-tarjeta-cabecera">
                                                                <strong>{caso.folio}</strong>
                                                                <span>{caso.porcentajeSimilitud}%</span>
                                                            </div>
                                                            <p><b>Obra original:</b> {caso.folioObraOriginal}</p>
                                                            <p><b>Obra sospechosa:</b> {caso.folioObraSospechosa}</p>
                                                            <p className="caso-tiempo">{tiempoEnEstado(caso)}</p>
                                                            <small>
                                                                Reportado: {new Date(caso.fechaReporte).toLocaleString("es-MX")}
                                                            </small>
                                                        </article>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                            {casosColumna.length === 0 && (
                                                <p className="casos-vacio">Arrastra aquí un caso</p>
                                            )}
                                        </div>
                                    )}
                                </Droppable>
                            </div>
                        );
                    })}
                </section>
            </DragDropContext>

            <button className="casos-recargar" type="button" onClick={consultarCasos}>
                Actualizar tablero
            </button>
        </main>
    );
}

export default Casos;
