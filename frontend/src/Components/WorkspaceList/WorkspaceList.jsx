import { useContext, useState } from "react";
import { Link } from "react-router";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { CreateWorkspaceModal } from "../modal/CreateWorkspaceModal.jsx";
import { EditWorkspaceModal } from "../modal/EditWorkspaceModal.jsx";
import { WorkspaceDetailModal } from "../modal/WorkspaceDetailModal.jsx";
import "./WorkspaceList.css";

const AVATAR_THEMES = [
    "workspace-avatar-theme-1",
    "workspace-avatar-theme-2",
    "workspace-avatar-theme-3",
];

export const WorkspaceList = () => {
    const { wokspace_error, currentWorkspaceList, handleDeleteWorkspace } = useContext(WorkspaceContext);
    const [showCreateWorkspaceModal, setShowCreateWorkspaceModal] = useState(false);
    const [editingWorkspace, setEditingWorkspace] = useState(null);
    const [detailWorkspace, setDetailWorkspace] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const confirmDelete = async (workspace) => {
        const ok = window.confirm(
            `¿Estás seguro de que deseas eliminar el espacio "${workspace.workspace_name}"? Esta acción borrará todos sus canales y mensajes.`
        );
        if (ok) {
            setDeletingId(workspace.workspace_id);
            try {
                await handleDeleteWorkspace(workspace.workspace_id);
            } catch (err) {
                alert(err.message || "Error al eliminar espacio de trabajo.");
            } finally {
                setDeletingId(null);
            }
        }
    };

    return (
        <div className="workspace-card">
            <div className="workspace-card-tabs">
                <span className="workspace-tab-active">Espacios de trabajo</span>
            </div>

            <div className="workspace-card-body">
                <p className="workspace-ready-label">Listo para comenzar</p>

                {wokspace_error && (
                    <div className="form-alert form-alert-error workspace-error-alert">
                        <p>{wokspace_error}</p>
                    </div>
                )}

                {currentWorkspaceList && currentWorkspaceList.length === 0 && (
                    <p className="workspace-empty-text">
                        Aún no perteneces a ningún espacio de trabajo.
                    </p>
                )}

                {currentWorkspaceList && currentWorkspaceList.length > 0 && (
                    <ul className="workspace-items-list">
                        {currentWorkspaceList.map((workspace, index) => {
                            const themeClass =
                                AVATAR_THEMES[index % AVATAR_THEMES.length];
                            const initial = workspace.workspace_name
                                ? workspace.workspace_name.charAt(0).toUpperCase()
                                : "W";

                            return (
                                <li
                                    key={workspace.workspace_id}
                                    className="workspace-item"
                                >
                                    <div className="workspace-item-row">
                                        <Link
                                            to={`/workspaces/${workspace.workspace_id}/channels`}
                                            className="workspace-item-link"
                                        >
                                            <div
                                                className={`workspace-item-avatar ${themeClass}`}
                                                aria-hidden="true"
                                            >
                                                <span>{initial}</span>
                                            </div>

                                            <div className="workspace-item-info">
                                                <h2>{workspace.workspace_name}</h2>
                                                <div className="workspace-item-meta">
                                                    <div
                                                        className="workspace-member-pills"
                                                        aria-hidden="true"
                                                    >
                                                        <span className="member-pill pill-teal">
                                                            {initial}
                                                        </span>
                                                    </div>
                                                    <p>
                                                        {workspace.workspace_members_count}
                                                        {workspace.workspace_members_count === 1
                                                            ? " miembro"
                                                            : " miembros"}
                                                    </p>
                                                </div>
                                            </div>

                                            <span
                                                className="workspace-item-arrow"
                                                aria-hidden="true"
                                            >
                                                →
                                            </span>
                                        </Link>

                                        <div className="workspace-item-actions">
                                            <button
                                                type="button"
                                                className="ws-action-btn"
                                                title="Ver detalle del espacio"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setDetailWorkspace(workspace);
                                                }}
                                            >
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="16" x2="12" y2="12" />
                                                    <line x1="12" y1="8" x2="12.01" y2="8" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                className="ws-action-btn ws-action-btn-edit"
                                                title="Editar espacio de trabajo"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setEditingWorkspace(workspace);
                                                }}
                                            >
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M12 20h9" />
                                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                className="ws-action-btn ws-action-btn-delete"
                                                title="Eliminar espacio de trabajo"
                                                disabled={deletingId === workspace.workspace_id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    confirmDelete(workspace);
                                                }}
                                            >
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>

            <div className="workspace-card-footer">
                {currentWorkspaceList &&
                    (currentWorkspaceList.length === 0 ? (
                        <button
                            type="button"
                            className="workspace-create-link-btn"
                            onClick={() => setShowCreateWorkspaceModal(true)}
                        >
                            Crea tu primer espacio de trabajo
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="workspace-create-link-btn"
                            onClick={() => setShowCreateWorkspaceModal(true)}
                        >
                            Crea un nuevo espacio de trabajo
                        </button>
                    ))}

                <p className="workspace-footer-help">
                    ¿No puedes ver tu espacio de trabajo?{" "}
                    <Link to="/login" className="form-link">
                        Prueba con otro correo electrónico
                    </Link>
                </p>
            </div>

            <CreateWorkspaceModal
                isOpen={showCreateWorkspaceModal}
                onClose={() => setShowCreateWorkspaceModal(false)}
            />

            {editingWorkspace && (
                <EditWorkspaceModal
                    isOpen={Boolean(editingWorkspace)}
                    workspace={editingWorkspace}
                    onClose={() => setEditingWorkspace(null)}
                />
            )}

            {detailWorkspace && (
                <WorkspaceDetailModal
                    isOpen={Boolean(detailWorkspace)}
                    workspace={detailWorkspace}
                    onClose={() => setDetailWorkspace(null)}
                />
            )}
        </div>
    );
};

export default WorkspaceList;
