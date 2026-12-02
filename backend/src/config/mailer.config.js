import nodemailer from "nodemailer";
import ENVIRONMENT from "./environment.config.js";

function parseRecipients(toField) {
    if (!toField) return [];
    if (Array.isArray(toField)) {
        return toField.map((item) =>
            typeof item === "string"
                ? { email: item.trim() }
                : { email: item.address, ...(item.name ? { name: item.name } : {}) }
        );
    }
    if (typeof toField === "object" && toField.address) {
        return [{ email: toField.address, ...(toField.name ? { name: toField.name } : {}) }];
    }
    return String(toField)
        .split(",")
        .map((email) => ({ email: email.trim() }))
        .filter((r) => r.email);
}

const brevoApiTransport = {
    name: "brevo-https-api",
    version: "1.0.0",
    send: async (mail, callback) => {
        try {
            const data = mail.data || {};
            const rawFrom = data.from || ENVIRONMENT.BREVO_SENDER_EMAIL || ENVIRONMENT.EMAIL_USER;
            const senderEmail = typeof rawFrom === "object" ? rawFrom.address : rawFrom;

            const payload = {
                sender: {
                    name: "UTN Slack",
                    email: senderEmail
                },
                to: parseRecipients(data.to),
                subject: data.subject,
                ...(data.html ? { htmlContent: data.html } : {}),
                ...(data.text ? { textContent: data.text } : {})
            };

            const response = await fetch("https://api.brevo.com/v3/smtp/email", {
                method: "POST",
                headers: {
                    "accept": "application/json",
                    "api-key": ENVIRONMENT.BREVO_API_KEY,
                    "content-type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json().catch(() => ({}));
            if (!response.ok) {
                const errMsg = result?.message || `Error HTTP ${response.status} al enviar correo con Brevo`;
                return callback(new Error(errMsg));
            }

            callback(null, {
                envelope: mail.message.getEnvelope(),
                messageId: result.messageId || `brevo-${Date.now()}`
            });
        } catch (error) {
            callback(error);
        }
    }
};

const appsScriptTransport = {
    name: "google-apps-script-https",
    version: "1.0.0",
    send: async (mail, callback) => {
        try {
            const data = mail.data || {};
            const recipients = parseRecipients(data.to).map((r) => r.email).join(", ");
            const response = await fetch(ENVIRONMENT.EMAIL_WEBHOOK_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify({
                    to: recipients,
                    subject: data.subject,
                    html: data.html || "",
                    text: data.text || ""
                })
            });

            const rawText = await response.text();
            let result = {};
            try {
                result = JSON.parse(rawText);
            } catch {
                // Si Apps Script devolvió HTML de error (ej. permisos incorrectos)
                if (!response.ok || rawText.includes("<title>")) {
                    return callback(new Error("El Web App de Google Apps Script no devolvió JSON válido. Verifica que el acceso esté en 'Cualquier persona' (Anyone)."));
                }
            }

            if (!response.ok || result.ok === false) {
                return callback(new Error(result.error || `Error HTTP ${response.status} al enviar correo vía Apps Script`));
            }

            callback(null, {
                envelope: mail.message.getEnvelope(),
                messageId: `apps-script-${Date.now()}`
            });
        } catch (error) {
            callback(error);
        }
    }
};

const mailer_transporter = ENVIRONMENT.EMAIL_WEBHOOK_URL
    ? nodemailer.createTransport(appsScriptTransport)
    : ENVIRONMENT.BREVO_API_KEY
        ? nodemailer.createTransport(brevoApiTransport)
        : nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            family: 4,
            connectionTimeout: 8000,
            greetingTimeout: 8000,
            socketTimeout: 8000,
            auth: {
                user: ENVIRONMENT.EMAIL_USER,
                pass: ENVIRONMENT.EMAIL_PASSWORD
            },
            tls: {
                rejectUnauthorized: false
            }
        });

export async function safeSendMail(mailOptions, timeoutMs = 8000) {
    try {
        await Promise.race([
            mailer_transporter.sendMail(mailOptions),
            new Promise((_, reject) => setTimeout(() => reject(new Error("SMTP_TIMEOUT")), timeoutMs))
        ]);
        return { success: true };
    } catch (error) {
        console.warn("Aviso: No se pudo enviar el correo:", error.message);
        return { success: false, error };
    }
}

export default mailer_transporter;