import express from "express";
import connectMongoDB from "./config/mongo.configDB.js";
import userRouter from "./routes/user.router.js";
import authRouter from "./routes/auth.router.js";
import jsonErrorHandler from "./middlewares/jsonError.middleware.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import successResponse from "./helpers/response.helper.js";
import workspaceRouter from "./routes/workspace.router.js";
import directMessageRouter from "./routes/directMessage.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import memberRouter from "./routes/member.router.js";
import authMiddleware from "./middlewares/auth.middleware.js";
import cors from 'cors';
import connectMongoDBMiddleware from "./middlewares/connectMongoDB.middleware.js";
// 1. Conectar a la base de datos
connectMongoDB().catch((err) => {
  console.error("Error en conexión inicial a MongoDB:", err.message);
});

const PORT = ENVIRONMENT.PORT || 3000;
const app = express();
app.use(connectMongoDBMiddleware)
app.use(cors());
app.use(express.json());

// Middleware para capturar errores de formato JSON (SyntaxError)
app.use(jsonErrorHandler);

// Endpoint de verificación de estado del servidor
app.get("/api/status", (req, res) => {
  return successResponse(res, "Express Server OK!");
});

// Endpoints de autenticación
app.use("/api/auth", authRouter);

// Endpoints de usuarios
app.use("/api/users", authMiddleware, userRouter);

// Espacios de trabajo (incluye sub-router de canales)
app.use('/api/workspaces', workspaceRouter);



// Mensajes directos
app.use('/api/directMessages', authMiddleware, directMessageRouter);
// Miembros
app.use('/api/members', authMiddleware, memberRouter);

// Manejador centralizado de errores
app.use(errorHandler);

// Iniciar servidor (solo en local o servidores tradicionales como Render; Vercel usa el export default)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
  });
}

export default app;



/* 
(autentificado) /api/wokspace
  traer la lista de trabajo de ese usuario

*/