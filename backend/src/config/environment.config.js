import { config } from 'dotenv';
config();

function clean(val) {
    if (typeof val !== 'string') return val;
    return val.trim().replace(/^["']|["']$/g, '');
}

const ENVIRONMENT = {
    MONGO_URI: clean(process.env.MONGO_URI),
    MONGO_DB_NAME: clean(process.env.MONGO_DB_NAME),
    PORT: clean(process.env.PORT),
    TOKEN_JWT_KEY: clean(process.env.TOKEN_JWT_KEY),
    EMAIL_USER: clean(process.env.EMAIL_USER),
    EMAIL_PASSWORD: clean(process.env.EMAIL_PASSWORD),
    EMAIL_WEBHOOK_URL: clean(process.env.EMAIL_WEBHOOK_URL),
    BREVO_API_KEY: clean(process.env.BREVO_API_KEY),
    BREVO_SENDER_EMAIL: clean(process.env.BREVO_SENDER_EMAIL),
    URL_BACKEND: clean(process.env.URL_BACKEND),
    URL_FRONTEND: clean(process.env.URL_FRONTEND)
}

export default ENVIRONMENT;