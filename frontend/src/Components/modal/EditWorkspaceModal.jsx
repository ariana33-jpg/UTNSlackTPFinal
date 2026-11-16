import { useContext, useEffect, useState } from "react";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { Modal } from "./Modal.jsx";

export const EditWorkspaceModal = ({ isOpen = false, onClose, workspace }) => {
    const { handleUpdateWorkspace } = useContext(WorkspaceContext);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (workspace) {
            setName(workspace.workspace_name || "");
            setDescription(workspace.workspace_description || "");
            setError(null);
        }
    }, [workspace, isOpen]);

    if (!workspace) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !description.trim()) return;

        setLoading(true);
        setError(null);
        try {
            await handleUpdateWorkspace(workspace.workspace_id, name.trim(), description.trim());
            onClose();
        } catch (err) {
            setError(err.message || "Error al actualizar el espacio de trabajo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Editar espacio de trabajo"
        >
            <p className="modal-subtitle">
                Modifica el nombre y la descripción de tu espacio de trabajo.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
                <div className="login-field">
                    <label htmlFor="edit-ws-name">Nombre</label>
                    <input
                        type="text"
                        id="edit-ws-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={40}
                        required
                    />
                </div>

                <div className="login-field">
                    <label htmlFor="edit-ws-description">Descripción</label>
                    <textarea
                        id="edit-ws-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={200}
                        required
                    />
                </div>

                {error && (
                    <div className="login-alert login-alert-error">
                        {error}
                    </div>
                )}

                <div className="modal-actions">
                    <button
                        type="button"
                        className="modal-cancel-btn"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="login-submit-btn"
                        disabled={loading || !name.trim() || !description.trim()}
                    >
                        {loading ? "Guardando..." : "Guardar cambios"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default EditWorkspaceModal;
