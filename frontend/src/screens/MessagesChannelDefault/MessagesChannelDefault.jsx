import React, { useContext } from "react";
import { useParams } from "react-router";
import { WorkspaceContext } from "../../Context/WorkspaceContext/WorkspaceContext.jsx";
import { SlackLogo } from "../../Components/Ui/SlackLogo.jsx";
import "./MessagesChannelDefault.css";

export const MessagesChannelDefaultScreen = () => {
    const { workspace_id } = useParams();
    const { currentWorkspaceList, currentWorkspace_id } = useContext(WorkspaceContext);

    const activeWorkspace = currentWorkspaceList?.find(
        (w) => w.workspace_id === (workspace_id || currentWorkspace_id)
    );

    const workspaceName = activeWorkspace?.workspace_name || "tu espacio de trabajo";

    return (
        <div className="channel-default-container">
            <div className="channel-default-card">
                <div className="channel-default-icon-wrap">
                    <SlackLogo showText={false} size={42} />
                </div>

                <h1 className="channel-default-title">
                    ¡Te damos la bienvenida a {workspaceName}!
                </h1>

                <p className="channel-default-desc">
                    Elige un canal en la barra lateral izquierda para comenzar a leer o
                    enviar mensajes con tus compañeros de equipo.
                </p>

                <div className="channel-default-tip">
                    <span role="img" aria-label="consejo">💡</span>
                    <span>
                        Puedes crear nuevos canales con el botón <strong>+</strong> para organizar los temas de tu proyecto.
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MessagesChannelDefaultScreen;
