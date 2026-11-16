import React, { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ChannelContext } from "../../Context/ChannelContext/ChannelContext.jsx";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { CreateChannelModal } from "../modal/CreateChannelModal.jsx";
import { EditChannelModal } from "../modal/EditChannelModal.jsx";
import "./ChannelList.css";

export const ChannelList = () => {
    const navigate = useNavigate();
    const { workspace_id, channel_id } = useParams();
    const { currentWorkspace_id, setCurrentWorkspace_id, currentWorkspaceList } = useContext(WorkspaceContext);
    const {
        currentchannelList,
        channel_error,
        channel_loading,
        handleDeleteChannel
    } = useContext(ChannelContext);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingChannel, setEditingChannel] = useState(null);

    useEffect(() => {
        if (workspace_id && workspace_id !== currentWorkspace_id) {
            setCurrentWorkspace_id(workspace_id);
        }
    }, [workspace_id, currentWorkspace_id, setCurrentWorkspace_id]);

    const activeWorkspace = currentWorkspaceList?.find(
        (w) => w.workspace_id === (workspace_id || currentWorkspace_id)
    );

    const workspaceName = activeWorkspace?.workspace_name || "UTN Slack";

    const confirmDeleteChannel = async (channel) => {
        const ok = window.confirm(
            `¿Estás seguro de que deseas eliminar el canal "#${channel.channel_name}"? Se borrarán todos sus mensajes.`
        );
        if (ok) {
            try {
                await handleDeleteChannel(channel.channel_id);
                if (channel_id === channel.channel_id) {
                    navigate(`/workspaces/${workspace_id || currentWorkspace_id}/channels`);
                }
            } catch (err) {
                alert(err.message || "Error al eliminar canal.");
            }
        }
    };

    return (
        <aside className="channel-sidebar-content" aria-label="Canales y secciones">
            <div className="channel-sidebar-header" title={`Espacio de trabajo: ${workspaceName}`}>
                <div className="channel-workspace-info">
                    <span className="channel-workspace-title">{workspaceName}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </div>

                <button
                    type="button"
                    className="channel-compose-btn"
                    title="Nuevo canal"
                    onClick={() => setShowCreateModal(true)}
                >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                </button>
            </div>

            <div className="channel-scrollable-body">
                <section className="channel-section">
                    <div className="channel-section-header">
                        <div className="channel-section-title">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                            <span>Canales</span>
                        </div>

                        <button
                            type="button"
                            className="channel-add-icon-btn"
                            title="Crear nuevo canal"
                            onClick={() => setShowCreateModal(true)}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                        </button>
                    </div>

                    {channel_error && (
                        <div className="channel-error-box">
                            <p>Error: {channel_error}</p>
                        </div>
                    )}

                    {channel_loading && !currentchannelList && (
                        <div className="channel-loading-box">
                            <p>Cargando canales...</p>
                        </div>
                    )}

                    <ul className="channel-items-list">
                        {currentchannelList &&
                            currentchannelList.map((channel) => {
                                const isActive = channel_id === channel.channel_id;
                                return (
                                    <li key={channel.channel_id} className="channel-item-wrapper">
                                        <Link
                                            to={`/workspaces/${workspace_id || currentWorkspace_id}/channels/${channel.channel_id}/messages`}
                                            className={`channel-item-link ${isActive ? "active" : ""}`}
                                            title={channel.channel_description || channel.channel_name}
                                        >
                                            <span className="channel-hash">#</span>
                                            <span className="channel-name-text">
                                                {channel.channel_name}
                                            </span>
                                        </Link>

                                        <div className="channel-item-actions">
                                            <button
                                                type="button"
                                                className="ch-action-btn"
                                                title="Editar canal"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setEditingChannel(channel);
                                                }}
                                            >
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M12 20h9" />
                                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                className="ch-action-btn ch-action-btn-delete"
                                                title="Eliminar canal"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    confirmDeleteChannel(channel);
                                                }}
                                            >
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                </svg>
                                            </button>
                                        </div>
                                    </li>
                                );
                            })}
                    </ul>

                    <div className="channel-add-action-item">
                        <CreateChannelModal
                            isOpen={showCreateModal}
                            onClose={() => setShowCreateModal(false)}
                        />
                    </div>
                </section>
            </div>

            {editingChannel && (
                <EditChannelModal
                    isOpen={Boolean(editingChannel)}
                    channel={editingChannel}
                    onClose={() => setEditingChannel(null)}
                />
            )}
        </aside>
    );
};

export default ChannelList;
