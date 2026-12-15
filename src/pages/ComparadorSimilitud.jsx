import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ComparadorSimilitud.css";

function ComparadorSimilitud() {
    const { folio } = useParams();
    const navigate = useNavigate();

    const [obraOriginal, setObraOriginal] = useState(null);
    const [similares, setSimilares] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const consultarSimilitud = async () => {
            try {
                setCargando(true);
                setError("");

                const respuesta = await fetch(
                    `https://registra-ip-server-1826.onrender.com/obras/${encodeURIComponent(folio)}/similares`
                );

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(resultado.mensaje || "No fue posible comparar las obras.");
                }

                setObraOriginal(resultado.obraOriginal);
                setSimilares(resultado.similares || []);
            } catch (error) {
                setError(error.message || "No se pudo conectar con el servidor.");
            } finally {
                setCargando(false);
            }
        };

        consultarSimilitud();
    }, [folio]);

    const obtenerNivel = (porcentaje) => {
        if (porcentaje > 70) return "alto";
        if (porcentaje >= 40) return "medio";
        return "bajo";
    };

    const renderizarMetadatos = (obra) => (
        <>
            <p><strong>Autor:</strong> {obra.autor || "No especificado"}</p>
            <p><strong>Categoría:</strong> {obra.categoria || "No especificada"}</p>
            <p><strong>Folio:</strong> {obra.folio}</p>
            <p><strong>Archivo:</strong> {obra.archivo || "No especificado"}</p>
            <p>
                <strong>Fecha de registro:</strong>{" "}
                {obra.fechaRegistro
                    ? new Date(obra.fechaRegistro).toLocaleDateString("es-MX")
                    : "No disponible"}
            </p>
            <p className="comparador-descripcion">
                <strong>Descripción:</strong> {obra.descripcion || "Sin descripción"}
            </p>
        </>
    );

    if (cargando) {
        return (
            <section className="comparador-container">
                <p className="comparador-mensaje" role="status">
                    Analizando similitudes entre las obras...
                </p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="comparador-container">
                <button
                    className="comparador-volver"
                    type="button"
                    onClick={() => navigate(-1)}
                >
                    ← Regresar
                </button>
                <div className="comparador-mensaje comparador-error" role="alert">
                    {error}
                </div>
            </section>
        );
    }

    return (
        <section className="comparador-container">
            <button
                className="comparador-volver"
                type="button"
                onClick={() => navigate(`/detalle-obra/${folio}`)}
            >
                ← Volver al detalle de la obra
            </button>

            <header className="comparador-encabezado">
                <span className="comparador-etiqueta">REGISTRA-IP · PRÁCTICA 06</span>
                <h1>Comparador de similitud</h1>
                <p>
                    Revisa las coincidencias entre la obra seleccionada y las
                    demás obras registradas en la plataforma.
                </p>
            </header>

            <div className="comparador-guia" role="note">
                <h2>¿Cómo interpretar el porcentaje?</h2>
                <p>El porcentaje indica la proporción de palabras compartidas entre los títulos y las descripciones analizadas. Es una referencia automática, no una prueba definitiva de plagio.</p>
                <ul>
                    <li><strong>0–39%:</strong> coincidencia baja.</li>
                    <li><strong>40–70%:</strong> coincidencia moderada.</li>
                    <li><strong>Más de 70%:</strong> coincidencia alta; puedes solicitar una revisión mediante un reporte.</li>
                </ul>
            </div>

            {obraOriginal && (
                <div className="comparador-resultados">
                    <div className="comparador-resumen">
                        <h2>Obra analizada</h2>
                        <p>
                            Se comparó <strong>{obraOriginal.titulo}</strong> contra
                            las demás obras registradas.
                        </p>
                    </div>

                    {similares.length === 0 ? (
                        <div className="comparador-vacio">
                            <h3>No hay obras para comparar</h3>
                            <p>Registra otra obra para comenzar a detectar similitudes.</p>
                        </div>
                    ) : (
                        similares.map((obra) => {
                            const nivel = obtenerNivel(obra.similitud);

                            return (
                                <article className="comparacion-fila" key={obra.folio}>
                                    <div className="comparacion-card comparacion-original">
                                        <span className="comparacion-tipo">OBRA ORIGINAL</span>
                                        <h3>{obraOriginal.titulo}</h3>
                                        {renderizarMetadatos(obraOriginal)}
                                    </div>

                                    <div className="comparacion-centro">
                                        <div className={`similitud-porcentaje similitud-${nivel}`}>
                                            {obra.similitud}%
                                        </div>
                                        <span>de similitud</span>
                                        <span className="comparador-ayuda-porcentaje">Comparación automática de texto</span>
                                        <div
                                            className="similitud-barra"
                                            role="progressbar"
                                            aria-label={`Porcentaje de similitud con ${obra.titulo}`}
                                            aria-valuemin="0"
                                            aria-valuemax="100"
                                            aria-valuenow={obra.similitud}
                                        >
                                            <div
                                                className={`similitud-barra-valor similitud-${nivel}`}
                                                style={{ width: `${obra.similitud}%` }}
                                            />
                                        </div>
                                        <span className={`similitud-estado similitud-texto-${nivel}`}>
                                            {nivel === "alto"
                                                ? "Coincidencia alta"
                                                : nivel === "medio"
                                                    ? "Coincidencia moderada"
                                                    : "Coincidencia baja"}
                                        </span>
                                    </div>

                                    <div className="comparacion-card comparacion-coincidencia">
                                        <span className="comparacion-tipo">POSIBLE COINCIDENCIA</span>
                                        <h3>{obra.titulo}</h3>
                                        {renderizarMetadatos(obra)}

                                        {obra.similitud > 70 && (
                                            <button
                                                className="comparador-reporte"
                                                aria-label={`Reportar posible plagio entre ${obraOriginal.titulo} y ${obra.titulo}`}
                                                type="button"
                                                onClick={async () => {
                                                    try {
                                                        const respuesta = await fetch("https://registra-ip-server-1826.onrender.com/casos", {
                                                            method: "POST",
                                                            headers: { "Content-Type": "application/json" },
                                                            body: JSON.stringify({
                                                                folioObraOriginal: obraOriginal.folio,
                                                                folioObraSospechosa: obra.folio,
                                                                porcentajeSimilitud: obra.similitud,
                                                                correoUsuario: JSON.parse(localStorage.getItem("registraIpUsuario") || "null")?.correo || "",
                                                                nombreUsuario: JSON.parse(localStorage.getItem("registraIpUsuario") || "null")?.nombre || ""
                                                            })
                                                        });
                                                        const resultado = await respuesta.json();
                                                        if (!respuesta.ok) {
                                                            throw new Error(resultado.mensaje || "No se pudo registrar el caso.");
                                                        }
                                                        window.alert(`Caso ${resultado.caso.folio} registrado correctamente.`);
                                                        navigate("/casos");
                                                    } catch (error) {
                                                        window.alert(error.message || "No fue posible conectar con el expediente de casos.");
                                                    }
                                                }}
                                            >
                                                Reportar como plagio
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })
                    )}
                </div>
            )}

            <p className="comparador-nota">
                Nota: el porcentaje es una simulación educativa basada en palabras
                compartidas entre títulos y descripciones. No representa una
                verificación profesional de plagio.
            </p>
        </section>
    );
}

export default ComparadorSimilitud;
