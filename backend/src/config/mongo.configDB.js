
import mongoose from "mongoose";
import dns from "node:dns";
import ENVIRONMENT from "./environment.config.js";

// Solo forzar DNS en desarrollo local (en Render/producción se debe usar el DNS nativo del contenedor)
if (!process.env.RENDER && process.env.NODE_ENV !== "production") {
    try {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch (error) {
        console.warn("No se pudo configurar DNS alternativo:", error.message);
    }
}

let connectionPromise = null;
async function connectMongoDB() {
    if (mongoose.connection.readyState === 1) {
        console.log('Base de datos ya conectada');
        return mongoose.connection;
    }
    if (!connectionPromise) {
        connectionPromise = mongoose.connect(
            ENVIRONMENT.MONGO_URI,
            {
                dbName: ENVIRONMENT.MONGO_DB_NAME || 'utn_slack',
                serverSelectionTimeoutMS: 10000
            }
        ).catch(error => {
            connectionPromise = null;
            throw error;
        });
    }
    await connectionPromise;
    console.log('Base de datos conectada correctamente');

    return mongoose.connection;
}
export default connectMongoDB;