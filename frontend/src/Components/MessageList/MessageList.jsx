import React, { useContext, useEffect, useState, useRef } from "react";
import { useParams } from "react-router";
import { MessagesContext } from "../../Context/MessagesContext/MessagesContext.jsx";
import { ChannelContext } from "../../Context/ChannelContext/ChannelContext.jsx";
import { MembersContext } from "../../Context/MembersContext/MembersContext.jsx";
import { UserContext } from "../../Context/UserContext/UserContext.jsx";
import { InvitationModal } from "../modal/InvitationModal.jsx";
import "./MessageList.css";

const AVATAR_COLORS = [
    "#e01e5a",
    "#36c5f0",
    "#2eb67d",
    "#ecb22e",
    "#4a154b",
    "#1264a3",
    "#b865e6",
    "#e8912d"
];

function getAvatarColor(name = "") {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % AVATAR_COLORS.length;
    return AVATAR_COLORS[index];
}

function formatMessageTime(dateString) {
    if (!dateString) return "Ahora";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Ahora";

    const now = new Date();
    const isToday =
        date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    const timeStr = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (isToday) {
        return `Hoy a las ${timeStr}`;
    }
    return `${date.toLocaleDateString([], { day: "numeric", month: "short" })}, ${timeStr}`;
}

export const MessageList = () => {
    const { channel_id } = useParams();
    const {
        currentMessagesList,
        message_error,
        handleSendMessage,
        handleUpdateMessage,
        handleDeleteMessage,
        sending_message
    } = useContext(MessagesContext);

    const { currentchannelList, currentchannel_id, setCurrentChannel_id } = useContext(ChannelContext);
    const { currentWorkspaceMembers } = useContext(MembersContext);
    const { currentUser } = useContext(UserContext);

    const [inputText, setInputText] = useState("");
    const [editingMessageId, setEditingMessageId] = useState(null);
    const [editingContent, setEditingContent] = useState("");
    const [showInviteModal, setShowInviteModal] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (channel_id && channel_id !== currentchannel_id) {
            setCurrentChannel_id(channel_id);
        }
    }, [channel_id, currentchannel_id, setCurrentChannel_id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentMessagesList]);

    const activeChannel = currentchannelList?.find(
        (ch) => ch.channel_id === (channel_id || currentchannel_id)
    );

    const channelName = activeChannel?.channel_name || "canal";
    const channelDescription = activeChannel?.channel_description || "¿De qué trata este canal?";
    const memberCount = currentWorkspaceMembers?.length || 1;

    const handleSubmitMessage = async (e) => {
        if (e) e.preventDefault();
        if (!inputText.trim() || sending_message) return;

        const text = inputText;
        setInputText("");
        if (handleSendMessage) {
            try {
                await handleSendMessage(text);
            } catch (err) {
                alert(err.message || "Error al enviar mensaje.");
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmitMessage();
        }
    };

    const startEditing = (msg) => {
        setEditingMessageId(msg._id);
        setEditingContent(msg.content);
    };

    const cancelEditing = () => {
        setEditingMessageId(null);
        setEditingContent("");
    };

    const saveEditing = async (message_id) => {
        if (!editingContent.trim()) return;
        try {
            await handleUpdateMessage(message_id, editingContent);
            setEditingMessageId(null);
            setEditingContent("");
        } catch (err) {
            alert(err.message || "Error al actualizar mensaje.");
        }
    };

    const confirmDeleteMessage = async (message_id) => {
        const ok = window.confirm("¿Estás seguro de que deseas eliminar este mensaje?");
        if (ok) {
            try {
                await handleDeleteMessage(message_id);
            } catch (err) {
                alert(err.message || "Error al eliminar mensaje.");
            }
        }
    };

    return (
        <section className="chat-container" aria-label={`Canal #${channelName}`}>
            {/* Header del canal */}
            <header className="chat-header">
                <div className="chat-header-left">
                    <div className="chat-header-title">
                        <span className="chat-header-hash">#</span>
                        <span>{channelName}</span>
                    </div>

                    <button type="button" className="chat-star-btn" title="Destacar este canal">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                    </button>

                    <div className="chat-header-divider" />

                    <span className="chat-header-topic" title={channelDescription}>
                        {channelDescription}
                    </span>
                </div>

                <div className="chat-header-right">
                    <button
                        type="button"
                        className="chat-members-badge"
                        title="Ver miembros del espacio"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <span>{memberCount}</span>
                    </button>

                    <button
                        type="button"
                        className="chat-invite-btn"
                        onClick={() => setShowInviteModal(true)}
                        title="Invitar a socios o compañeros"
                    >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        <span>Invitar</span>
                    </button>
                </div>
            </header>

            {/* Mensajes del canal */}
            <div className="chat-messages-feed">
                {/* Introducción de bienvenida del canal */}
                <div className="chat-channel-intro">
                    <div className="chat-intro-icon">#</div>
                    <h2>¡Te damos la bienvenida a #{channelName}!</h2>
                    <p>
                        Este es el comienzo del canal <strong>#{channelName}</strong>.
                        {channelDescription && ` ${channelDescription}`}
                    </p>
                </div>

                {message_error && (
                    <div className="form-alert form-alert-error" style={{ marginBottom: "12px" }}>
                        <p>{message_error}</p>
                    </div>
                )}

                {/* Lista de mensajes */}
                {currentMessagesList && currentMessagesList.length > 0 && (
                    currentMessagesList.map((msg) => {
                        const msgUserId = typeof msg.id_user === "object" ? msg.id_user?._id : msg.id_user;
                        const isOwnMessage = Boolean(currentUser?._id && msgUserId && msgUserId === currentUser._id);
                        const author =
                            msg.id_user?.userName ||
                            msg.id_user?.name ||
                            (isOwnMessage ? currentUser?.userName : null) ||
                            msg.author ||
                            "Usuario";
                        const initial = author.charAt(0).toUpperCase();
                        const avatarBg = getAvatarColor(author);
                        const isEditing = editingMessageId === msg._id;

                        return (
                            <div key={msg._id || msg.createdAt + Math.random()} className="chat-message-item">
                                <div
                                    className="chat-msg-avatar"
                                    style={{ backgroundColor: avatarBg }}
                                    aria-hidden="true"
                                >
                                    {initial}
                                </div>
                                <div className="chat-msg-content">
                                    <div className="chat-msg-header">
                                        <span className="chat-msg-author">{author}</span>
                                        <span className="chat-msg-timestamp">
                                            {formatMessageTime(msg.createdAt)}
                                        </span>
                                    </div>

                                    {isEditing ? (
                                        <div className="chat-msg-edit-box">
                                            <textarea
                                                className="chat-msg-edit-input"
                                                value={editingContent}
                                                onChange={(e) => setEditingContent(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter" && !e.shiftKey) {
                                                        e.preventDefault();
                                                        saveEditing(msg._id);
                                                    } else if (e.key === "Escape") {
                                                        cancelEditing();
                                                    }
                                                }}
                                                rows={2}
                                                autoFocus
                                            />
                                            <div className="chat-msg-edit-actions">
                                                <button
                                                    type="button"
                                                    className="msg-btn-cancel"
                                                    onClick={cancelEditing}
                                                >
                                                    Cancelar
                                                </button>
                                                <button
                                                    type="button"
                                                    className="msg-btn-save"
                                                    onClick={() => saveEditing(msg._id)}
                                                    disabled={!editingContent.trim()}
                                                >
                                                    Guardar cambios
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="chat-msg-body">{msg.content}</div>
                                    )}
                                </div>

                                {/* Acciones al pasar el mouse por el mensaje (solo para el autor) */}
                                {!isEditing && isOwnMessage && (
                                    <div className="chat-msg-actions-bar">
                                        <button
                                            type="button"
                                            className="msg-action-btn"
                                            title="Editar mensaje"
                                            onClick={() => startEditing(msg)}
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 20h9" />
                                                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                            </svg>
                                        </button>
                                        <button
                                            type="button"
                                            className="msg-action-btn msg-action-delete"
                                            title="Eliminar mensaje"
                                            onClick={() => confirmDeleteMessage(msg._id)}
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="3 6 5 6 21 6" />
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                            </svg>
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Compositor / Caja de entrada de mensaje */}
            <div className="chat-composer-container">
                <form className="chat-composer-box" onSubmit={handleSubmitMessage}>
                    <div className="chat-composer-toolbar" aria-label="Herramientas de formato">
                        <button type="button" className="composer-tool-btn" title="Negrita (B)">
                            <strong>B</strong>
                        </button>
                        <button type="button" className="composer-tool-btn" title="Cursiva (I)">
                            <em>I</em>
                        </button>
                        <button type="button" className="composer-tool-btn" title="Tachado">
                            <s>S</s>
                        </button>
                        <button type="button" className="composer-tool-btn" title="Enlace">
                            🔗
                        </button>
                        <button type="button" className="composer-tool-btn" title="Código">
                            &lt;/&gt;
                        </button>
                    </div>

                    <textarea
                        className="chat-composer-input"
                        placeholder={`Enviar un mensaje a #${channelName}`}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={1}
                        required
                    />

                    <div className="chat-composer-footer">
                        <span className="composer-hint">
                            <strong>Enter</strong> para enviar, <strong>Shift + Enter</strong> para nueva línea
                        </span>

                        <button
                            type="submit"
                            className="composer-send-btn"
                            disabled={!inputText.trim() || sending_message}
                            title="Enviar mensaje"
                        >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13" />
                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>
                        </button>
                    </div>
                </form>
            </div>

            {showInviteModal && (
                <InvitationModal
                    isOpen={showInviteModal}
                    onClose={() => setShowInviteModal(false)}
                />
            )}
        </section>
    );
};

export default MessageList;
