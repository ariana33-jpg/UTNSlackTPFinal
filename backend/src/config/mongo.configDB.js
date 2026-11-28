
import mongoose from "mongoose";
import dns from "node:dns";
import ENVIRONMENT from "./environment.config.js";

// Usar DNS públicos para resolver registros SRV de MongoDB Atlas y evitar el error ECONNREFUSED de routers locales
try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (error) {
    console.warn("No se pudo configurar DNS alternativo:", error.message);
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