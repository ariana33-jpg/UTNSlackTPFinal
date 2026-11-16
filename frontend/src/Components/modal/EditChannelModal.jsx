import { useContext, useEffect, useState } from "react";
import { ChannelContext } from "../../Context/ChannelContext/ChannelContext.jsx";
import { Modal } from "./Modal.jsx";

export const EditChannelModal = ({ isOpen = false, onClose, channel }) => {
    const { handleUpdateChannel } = useContext(ChannelContext);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (channel) {
            setName(channel.channel_name || "");
            setDescription(channel.channel_description || "");
            setError(null);
        }
    }, [channel, isOpen]);

    if (!channel) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !description.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const sanitizedName = name.trim().toLowerCase().replace(/\s+/g, "-");
            await handleUpdateChannel(channel.channel_id, sanitizedName, description.trim());
            onClose();
        } catch (err) {
            setError(err.message || "Error al actualizar el canal.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Editar #${channel.channel_name}`}
        >
            <p className="modal-subtitle">
                Modifica el nombre y propósito de este canal.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
                <div className="login-field">
                    <label htmlFor="edit-ch-name">Nombre</label>
                    <input
                        type="text"
                        id="edit-ch-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={50}
                        required
                    />
                </div>

                <div className="login-field">
                    <label htmlFor="edit-ch-description">Descripción</label>
                    <input
                        type="text"
                        id="edit-ch-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={100}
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
                        disabled={loading || !name.trim()}
                    >
                        {loading ? "Guardando..." : "Guardar cambios"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default EditChannelModal;
