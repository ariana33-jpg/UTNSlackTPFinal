# UTN Slack - Frontend (React + Vite)

Aplicación cliente desarrollada con **React 19** y **Vite** para el Trabajo Práctico Final. Se conecta a la API REST del backend mediante `fetch`, gestiona la sesión con JWT (`AuthMiddleware` y `UserContext`) y ofrece una interfaz responsiva (de `320px` a `2000px`) inspirada en Slack.

> Para ver la documentación completa del proyecto (arquitectura, endpoints, colección de Postman y consignas), consulta el [README principal](../README.md).

---

## 🛠️ Requisitos y Configuración Local

1. Instalar dependencias dentro de la carpeta `frontend/`:
   ```bash
   npm install
   ```

2. Crear un archivo `.env` en `frontend/` con la URL de la API backend:
   ```env
   VITE_URL_BACKEND=http://localhost:3000
   ```

---

## 📜 Scripts Disponibles

* `npm run dev` — Inicia el servidor de desarrollo de Vite (`http://localhost:5173`).
* `npm run build` — Compila la aplicación optimizada para producción en la carpeta `dist/`.
* `npm run preview` — Previsualiza localmente la build de producción.
* `npm run lint` — Ejecuta ESLint para revisar la calidad del código.

---

## 📂 Estructura Principal

```text
frontend/src/
├── Components/    # Componentes de UI (Navbar, Chat, Modales, Formularios, Logo SVG)
├── Context/       # Contextos globales (User, Workspace, Channel, Messages, Members)
├── config/        # Lectura de variables de entorno (VITE_URL_BACKEND)
├── hooks/         # Custom hooks para formularios y peticiones HTTP
├── Layout/        # Estructura principal del espacio de trabajo estilo Slack
├── middleware/    # Protección de rutas privadas en React Router
├── screens/       # Pantallas de la aplicación (Home, Login, Registro, Workspaces, Chat)
└── services/      # Clientes HTTP hacia la API REST
```

---

## 🌐 Despliegue en Producción

* **Frontend (Vercel):** [https://utn-slack-tp-final.vercel.app](https://utn-slack-tp-final.vercel.app)
* **Backend API (Vercel):** [https://utnslacktpfinal-backend-one.vercel.app](https://utnslacktpfinal-backend-one.vercel.app)
