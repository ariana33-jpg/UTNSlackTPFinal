
import mongoose from "mongoose";
import ENVIRONMENT from "./environment.config.js";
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