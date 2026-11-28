import ServerError from "../helpers/error.helper.js";
import { isValidEmail } from "../helpers/emailHelpers/emailvalidation.helper.js";

/**
 * Middleware de validación de entradas (inputs) para Express.
 * Permite validar campos requeridos, formato de email y longitudes mínimas/máximas.
 *
 * @param {Object} rules - Definición de reglas por campo.
 * Ejemplo:
 * {
 *   email: { required: true, isEmail: true },
 *   password: { required: true, minLength: 6 },
 *   name: { required: true, maxLength: 50 }
 * }
 */
export function validateInput(rules = {}) {
    return (req, res, next) => {
        const errors = [];
        const body = req.body || {};

        for (const [field, rule] of Object.entries(rules)) {
            const val = body[field];
            const stringVal = typeof val === "string" ? val.trim() : val;

            // Validación de campo requerido
            if (rule.required && (stringVal === undefined || stringVal === null || stringVal === "")) {
                errors.push(`El campo '${field}' es obligatorio.`);
                continue;
            }

            // Si no es requerido y viene vacío, saltar otras validaciones
            if (!rule.required && (stringVal === undefined || stringVal === null || stringVal === "")) {
                continue;
            }

            // Validación de email
            if (rule.isEmail && !isValidEmail(stringVal)) {
                errors.push(`El campo '${field}' debe tener un formato de correo electrónico válido.`);
            }

            // Validación de longitud mínima
            if (rule.minLength && typeof stringVal === "string" && stringVal.length < rule.minLength) {
                errors.push(`El campo '${field}' debe tener al menos ${rule.minLength} caracteres.`);
            }

            // Validación de longitud máxima
            if (rule.maxLength && typeof stringVal === "string" && stringVal.length > rule.maxLength) {
                errors.push(`El campo '${field}' no puede superar los ${rule.maxLength} caracteres.`);
            }
        }

        if (errors.length > 0) {
            return next(new ServerError(errors[0], 400, "VALIDATION_ERROR"));
        }

        next();
    };
}

export default validateInput;
