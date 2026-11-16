import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../../Context/UserContext/UserContext.jsx";
import { Modal } from "./Modal.jsx";
import "./UserProfileModal.css";

export const UserProfileModal = ({ isOpen = false, onClose }) => {
    const navigate = useNavigate();
    const { currentUser, handleUpdateUser, handleDeleteUser, handleLogout } = useContext(UserContext);
    const [userName, setUserName] = useState("");
    const [loading, setLoading] = useState(false);
    const [statusMsg, setStatusMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    useEffect(() => {
        if (currentUser) {
            setUserName(currentUser.userName || "");
        }
        setStatusMsg(null);
        setErrorMsg(null);
    }, [currentUser, isOpen]);

    const handleSave = async (e) => {
        e.preventDefault();
        if (!userName.trim()) return;

        setLoading(true);
        setStatusMsg(null);
        setErrorMsg(null);
        try {
            await handleUpdateUser(userName.trim());
            setStatusMsg("Perfil actualizado correctamente.");
        } catch (err) {
            setErrorMsg(err.message || "Error al actualizar perfil.");
        } finally {
            setLoading(false);
        }
    };

    const confirmDeleteAccount = async () => {
        const ok = window.confirm(
            "¿Estás seguro de que deseas eliminar tu cuenta de usuario? Esta acción es irreversible."
        );
        if (ok) {
            try {
                await handleDeleteUser();
                onClose();
                navigate("/login");
            } catch (err) {
                alert(err.message || "Error al eliminar usuario.");
            }
        }
    };

    const onLogout = () => {
        handleLogout();
        onClose();
        navigate("/login");
    };

    const initial = userName ? userName.charAt(0).toUpperCase() : "U";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Mi Perfil de Slack">
            <div className="profile-modal-body">
                <div className="profile-avatar-large">{initial}</div>

                <div className="profile-info-block">
                    <span className="profile-email-badge">
                        {currentUser?.email || "usuario@slack.com"}
                    </span>
                </div>

                <form className="login-form" onSubmit={handleSave} style={{ width: "100%" }}>
                    <div className="login-field">
                        <label htmlFor="profile-username">Nombre de usuario</label>
                        <input
                            type="text"
                            id="profile-username"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            maxLength={30}
                            required
                        />
                    </div>

                    {statusMsg && (
                        <div className="login-alert login-alert-success">
                            {statusMsg}
                        </div>
                    )}

                    {errorMsg && (
                        <div className="login-alert login-alert-error">
                            {errorMsg}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-submit-btn"
                        disabled={loading || !userName.trim() || userName === currentUser?.userName}
                    >
                        {loading ? "Guardando..." : "Guardar cambios"}
                    </button>
                </form>

                <div className="profile-danger-zone">
                    <button
                        type="button"
                        className="profile-logout-btn"
                        onClick={onLogout}
                    >
                        Cerrar sesión
                    </button>

                    <button
                        type="button"
                        className="profile-delete-btn"
                        onClick={confirmDeleteAccount}
                    >
                        Eliminar mi cuenta
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default UserProfileModal;
