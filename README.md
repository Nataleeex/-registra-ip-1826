# REGISTRA-IP

**Sistema de registro y verificación de autoría**

**Alumno:** Isaac Emmanuel Martinez Torres  
**Boleta:** 2025601826  
**Institución:** Instituto Politécnico Nacional (IPN) – UPIICSA  
**Asignatura:** Diseño de Interfaces de Usuario

## Descripción del proyecto

REGISTRA-IP es una aplicación web académica orientada al registro de obras digitales y a la gestión de reportes de posibles coincidencias. Permite registrar creadores, almacenar información de obras, consultar coincidencias de texto y dar seguimiento a expedientes.

El proyecto incluye una Progressive Web App (PWA), por lo que puede instalarse desde el navegador en dispositivos compatibles sin utilizar una tienda de aplicaciones.

## Enlaces del sistema

- **Aplicación web (frontend):** https://registra-ip-1826.vercel.app/
- **Servicio backend:** https://registra-ip-server-1826.onrender.com/

## Funcionalidades principales

- Registro de creadores y selección de rol para el entorno de demostración.
- Registro de obras con archivo y metadatos.
- Generación de folios de obra con el prefijo `OBRA-1826-`.
- Consulta y visualización de obras registradas.
- Comparación educativa de títulos y descripciones mediante coincidencia de palabras y cálculo de similitud Jaccard.
- Presentación de las tres obras con mayor similitud.
- Creación y seguimiento de expedientes de casos.
- Flujo de estados de los casos: Reportado, En revisión y Resuelto.
- Gestión de notificaciones relacionadas con coincidencias y cambios de estado.
- Generación de certificados PDF con código QR.
- Instalación como PWA y disponibilidad de la estructura de la aplicación para uso sin conexión.

> **Nota académica:** el porcentaje de similitud es una comparación educativa de texto; no constituye una prueba de plagio ni sustituye una revisión especializada. Los roles implementados son demostrativos y no equivalen a un sistema de autenticación y autorización de producción.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- React Router
- JavaScript
- CSS
- jsPDF y qrcode para la generación de certificados y códigos QR
- Service Worker y Web App Manifest para la PWA

### Backend
- Node.js
- Express
- Multer para la recepción de archivos
- CORS
- Almacenamiento de metadatos mediante archivos JSON

## Estructura general

```text
registra-ip/
├── public/
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── robots.txt
│   ├── pwa-192x192.png
│   └── pwa-512x512.png
├── src/
│   ├── components/
│   ├── pages/
│   └── utils/
├── index.html
├── package.json
└── vite.config.js
```

El backend se encuentra en el repositorio independiente: [registra-ip-server-1826](https://github.com/Nataleeex/registra-ip-server-1826).

## Ejecución local

### Requisitos
- Node.js y npm.
- Git.

### Frontend

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Nataleeex/-registra-ip-1826.git
   ```
2. Entrar a la carpeta e instalar dependencias:
   ```bash
   cd registra-ip
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### Backend

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Nataleeex/registra-ip-server-1826.git
   ```
2. Entrar a la carpeta e instalar dependencias:
   ```bash
   cd registra-ip-server-1826
   npm install
   ```
3. Iniciar el servidor:
   ```bash
   npm start
   ```

El backend utiliza el puerto indicado por la variable de entorno `PORT`; si no existe, utiliza el puerto local 4000.

## Instalación de la PWA desde un celular

### Android (Chrome)
1. Abrir https://registra-ip-1826.vercel.app/ en Chrome.
2. Abrir el menú del navegador.
3. Seleccionar **Instalar aplicación** o **Agregar a pantalla principal**, según la opción que muestre el dispositivo.
4. Confirmar la instalación.
5. Abrir REGISTRA-IP desde el nuevo icono de la pantalla de inicio.

### iPhone o iPad (Safari)
1. Abrir https://registra-ip-1826.vercel.app/ en Safari.
2. Pulsar el botón **Compartir**.
3. Seleccionar **Agregar a pantalla de inicio**.
4. Confirmar con **Agregar**.
5. Abrir REGISTRA-IP desde el icono creado.

La disponibilidad de las opciones puede variar según el navegador y el dispositivo.

## Compilación de producción

Para generar la versión de producción del frontend:

```bash
npm run build
```

Para probar localmente el resultado:

```bash
npm run preview
```

La carpeta generada para producción es `dist/`.

## Despliegue

- El frontend se publica mediante Vercel desde este repositorio.
- El backend se publica mediante Render desde el repositorio independiente.
- El frontend utiliza la URL pública del backend para realizar sus peticiones.

## Alcance y consideraciones

REGISTRA-IP fue desarrollado como proyecto académico. La comparación de similitud es orientativa y los roles de demostración no deben considerarse controles de seguridad para un entorno productivo. El backend utiliza archivos JSON y almacenamiento local para los datos y archivos recibidos; por ello, esta implementación no debe interpretarse como una arquitectura de almacenamiento persistente de producción.

## Autor

**Isaac Emmanuel Martinez Torres**  
Boleta: **2025601826**  
Instituto Politécnico Nacional – UPIICSA  
Diseño de Interfaces de Usuario
