import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { UserProfileModal } from "../modal/UserProfileModal.jsx";
import "./WorkspaceNavBar.css";

export const WorkspaceNavbar = () => {
    const { currentWorkspaceList, currentWorkspace_id } = useContext(WorkspaceContext);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const location = useLocation();

    const currentWorkspace = currentWorkspaceList?.find(
        (w) => w.workspace_id === currentWorkspace_id
    );

    const initial = currentWorkspace?.workspace_name
        ? currentWorkspace.workspace_name.charAt(0).toUpperCase()
        : "W";

    const isHome = location.pathname.includes("/channels");

    return (
        <>
            <nav className="workspace-navbar-rail" aria-label="Navegación principal de Slack">
                <div className="workspace-rail-top">
                    <Link
                        to="/workspaces"
                        className="workspace-badge-btn"
                        title={`Espacio actual: ${currentWorkspace?.workspace_name || "Workspace"} (Clic para cambiar)`}
                    >
                        <span>{initial}</span>
                    </Link>

                    <div className="workspace-rail-divider" />

                    <ul className="workspace-rail-nav">
                        <li className="workspace-rail-item">
                            <Link
                                to={`/workspaces/${currentWorkspace_id}/channels`}
                                className={`rail-action-btn ${isHome ? "active" : ""}`}
                                title="Inicio"
                            >
                                <svg className="rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                    <polyline points="9 22 9 12 15 12 15 22" />
                                </svg>
                                <span className="rail-label">Inicio</span>
                            </Link>
                        </li>

                        <li className="workspace-rail-item">
                            <button
                                type="button"
                                className="rail-action-btn"
                                title="Mensajes directos"
                            >
                                <svg className="rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                                <span className="rail-label">DMs</span>
                            </button>
                        </li>

                        <li className="workspace-rail-item">
                            <button
                                type="button"
                                className="rail-action-btn"
                                title="Actividad"
                            >
                                <svg className="rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                </svg>
                                <span className="rail-label">Actividad</span>
                            </button>
                        </li>

                        <li className="workspace-rail-item">
                            <Link
                                to="/workspaces"
                                className="rail-action-btn"
                                title="Cambiar espacio de trabajo"
                            >
                                <svg className="rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                                </svg>
                                <span className="rail-label">Espacios</span>
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="workspace-rail-bottom">
                    <button
                        type="button"
                        className="rail-action-btn"
                        title="Mi perfil y ajustes de cuenta"
                        onClick={() => setShowProfileModal(true)}
                    >
                        <svg className="rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </svg>
                        <span className="rail-label">Ajustes</span>
                    </button>
                </div>
            </nav>

            {showProfileModal && (
                <UserProfileModal
                    isOpen={showProfileModal}
                    onClose={() => setShowProfileModal(false)}
                />
            )}
        </>
    );
};

export default WorkspaceNavbar;
