import ENVIRONMENT from "../../config/environment.config.js";
import path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function emailFormater(userName = null, email, token = null, subject, emailType, extraData = {}) {
    const templatePath = path.join(__dirname, "../../EmailTemplate", `${emailType}.ejs`);
    const urlBase = (ENVIRONMENT.URL_FRONTEND || "").replace(/\/+$/, "");
    const emailContent = await ejs.renderFile(templatePath, {
        userName,
        email,
        token,
        url_base: urlBase,
        ...extraData
    });
    return {
        to: email,
        from: ENVIRONMENT.BREVO_SENDER_EMAIL || ENVIRONMENT.EMAIL_USER,
        subject: subject,
        html: emailContent
    }
}
export default emailFormater;