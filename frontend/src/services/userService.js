import ENVIRONMENT from "../config/envConfig.js";

const url_backend = ENVIRONMENT.URL_BACKEND;

export async function getUserProfile(userToken) {
    const response = await fetch(`${url_backend}/api/users/me`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${userToken}`,
        },
    });
    const data = await response.json();
    if (!data.ok) {
        throw new Error(data.message || "Error al obtener perfil.");
    }
    return data;
}

export async function updateUserProfile(userName, userToken) {
    const response = await fetch(`${url_backend}/api/users/me`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({ userName }),
    });
    const data = await response.json();
    if (!data.ok) {
        throw new Error(data.message || "Error al actualizar perfil.");
    }
    return data;
}

export async function deleteUserProfile(userToken) {
    const response = await fetch(`${url_backend}/api/users/me`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${userToken}`,
        },
    });
    const data = await response.json();
    if (!data.ok) {
        throw new Error(data.message || "Error al eliminar usuario.");
    }
    return data;
}
