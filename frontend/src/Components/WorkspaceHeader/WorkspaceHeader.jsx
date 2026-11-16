import React, { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { UserContext } from "../../Context/UserContext/UserContext.jsx";
import { UserProfileModal } from "../modal/UserProfileModal.jsx";
import "./WorkspaceHeader.css";

export const WorkspaceHeader = () => {
    const navigate = useNavigate();
    const { currentWorkspaceList, currentWorkspace_id } = useContext(WorkspaceContext);
    const { currentUser } = useContext(UserContext);
    const [showProfileModal, setShowProfileModal] = useState(false);

    const currentWorkspace = currentWorkspaceList?.find(
        (w) => w.workspace_id === currentWorkspace_id
    );

    const workspaceName = currentWorkspace?.workspace_name || "UTN Slack";
    const userInitial = currentUser?.userName
        ? currentUser.userName.charAt(0).toUpperCase()
        : "U";

    return (
        <>
            <header className="workspace-header">
                <div className="workspace-header-left">
                    <button
                        type="button"
                        className="header-icon-btn"
                        title="Atrás"
                        onClick={() => navigate(-1)}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        className="header-icon-btn"
                        title="Adelante"
                        onClick={() => navigate(1)}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        className="header-icon-btn"
                        title="Historial de mensajes recientes"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                    </button>
                </div>

                <div className="workspace-header-center">
                    <div className="workspace-search-bar" role="search">
                        <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="search-input"
                            placeholder={`Buscar en ${workspaceName}`}
                            aria-label="Buscar"
                        />
                        <span className="search-kbd">Ctrl K</span>
                    </div>
                </div>

                <div className="workspace-header-right">
                    <button
                        type="button"
                        className="header-icon-btn"
                        title="Ayuda"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        className="header-user-btn"
                        title="Ver mi perfil y opciones de cuenta"
                        onClick={() => setShowProfileModal(true)}
                    >
                        <div className="header-user-avatar">
                            {userInitial}
                        </div>
                        <span className="header-status-dot" aria-label="En línea" />
                    </button>
                </div>
            </header>

            {showProfileModal && (
                <UserProfileModal
                    isOpen={showProfileModal}
                    onClose={() => setShowProfileModal(false)}
                />
            )}
        </>
    );
};

export default WorkspaceHeader;
