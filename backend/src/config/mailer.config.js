import nodemailer from "nodemailer";
import ENVIRONMENT from "./environment.config.js";


const mailer_transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: ENVIRONMENT.EMAIL_USER,
        pass: ENVIRONMENT.EMAIL_PASSWORD
    },
    tls: {
        rejectUnauthorized: false
    }
});

export async function safeSendMail(mailOptions, timeoutMs = 4000) {
    try {
        await Promise.race([
            mailer_transporter.sendMail(mailOptions),
            new Promise((_, reject) => setTimeout(() => reject(new Error("SMTP_TIMEOUT")), timeoutMs))
        ]);
        return { success: true };
    } catch (error) {
        console.warn("Aviso: No se pudo enviar el correo por SMTP (posible bloqueo de puertos de Render Free):", error.message);
        return { success: false, error };
    }
}

export default mailer_transporter;