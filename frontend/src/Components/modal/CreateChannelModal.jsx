import { useContext, useEffect, useState } from "react";
import useForm from "../../hooks/useForm.js";
import { ChannelContext } from "../../Context/ChannelContext/ChannelContext.jsx";
import { Modal } from "./Modal.jsx";

export const CreateChannelModal = ({ isOpen: controlledIsOpen, onClose: controlledOnClose }) => {
    const {
        create_channel_loading,
        create_channel_error,
        create_channel_response,
        handleCreateChannel
    } = useContext(ChannelContext);

    const [internalOpen, setInternalOpen] = useState(false);
    const isControlled = controlledIsOpen !== undefined;
    const isModalOpen = isControlled ? controlledIsOpen : internalOpen;

    const initial_form = { name: "", description: "" };
    const { formState, handleChangeInput, resetForm } = useForm(initial_form);

    const handleOpenModal = () => {
        if (!isControlled) setInternalOpen(true);
    };

    const handleCloseModal = () => {
        resetForm();
        if (isControlled) {
            if (controlledOnClose) controlledOnClose();
        } else {
            setInternalOpen(false);
        }
    };

    useEffect(() => {
        if (create_channel_response?.data?.channel && isModalOpen) {
            handleCloseModal();
        }
    }, [create_channel_response]);

    const onSubmit = (e) => {
        e.preventDefault();
        if (!formState.name.trim()) return;
        // Formatear automáticamente el nombre del canal en minúsculas y con guiones como en Slack
        const sanitizedName = formState.name.trim().toLowerCase().replace(/\s+/g, "-");
        handleCreateChannel(sanitizedName, formState.description);
    };

    return (
        <>
            {!isControlled && (
                <button
                    type="button"
                    className="channel-add-channel-btn"
                    onClick={handleOpenModal}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    <span>Agregar canal</span>
                </button>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Crear un canal"
            >
                <p className="modal-subtitle">
                    Los canales son el lugar donde tu equipo se comunica. Son más
                    útiles cuando se organizan en torno a un tema, por ejemplo:{" "}
                    <strong>#marketing</strong> o <strong>#entregas-tp</strong>.
                </p>

                <form className="login-form" onSubmit={onSubmit}>
                    <div className="login-field">
                        <label htmlFor="channel-name">Nombre</label>
                        <input
                            type="text"
                            id="channel-name"
                            name="name"
                            placeholder="p. ej. plan-presupuesto"
                            value={formState.name}
                            onChange={handleChangeInput}
                            maxLength={50}
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="channel-description">Descripción</label>
                        <input
                            type="text"
                            id="channel-description"
                            name="description"
                            placeholder="¿De qué trata este canal?"
                            value={formState.description}
                            onChange={handleChangeInput}
                            required
                        />
                    </div>

                    {create_channel_error && !create_channel_loading && (
                        <div className="login-alert login-alert-error">
                            {create_channel_error}
                        </div>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="modal-cancel-btn"
                            onClick={handleCloseModal}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="login-submit-btn"
                            disabled={create_channel_loading || !formState.name.trim()}
                        >
                            {create_channel_loading ? "Creando..." : "Crear canal"}
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    );
};

export default CreateChannelModal;
