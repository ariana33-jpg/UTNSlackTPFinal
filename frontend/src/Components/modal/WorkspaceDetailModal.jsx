import { Modal } from "./Modal.jsx";

export const WorkspaceDetailModal = ({ isOpen = false, onClose, workspace }) => {
    if (!workspace) return null;

    const initial = workspace.workspace_name
        ? workspace.workspace_name.charAt(0).toUpperCase()
        : "W";

    const formattedDate = workspace.workspace_creation_date
        ? new Date(workspace.workspace_creation_date).toLocaleDateString("es-ES", {
              day: "numeric",
              month: "long",
              year: "numeric"
          })
        : "No especificada";

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Detalle del Espacio de Trabajo"
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div
                        style={{
                            width: "52px",
                            height: "52px",
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #e01e5a, #ecb22e)",
                            color: "#fff",
                            fontSize: "1.4rem",
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0
                        }}
                    >
                        {initial}
                    </div>
                    <div>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#1d1c1d", margin: 0 }}>
                            {workspace.workspace_name}
                        </h3>
                        <span style={{ fontSize: "0.85rem", color: "#616061" }}>
                            Rol: <strong>{workspace.workspace_role || "owner"}</strong>
                        </span>
                    </div>
                </div>

                <div style={{ background: "#f8f8f8", padding: "14px", borderRadius: "8px", border: "1px solid #ebebeb" }}>
                    <p style={{ margin: "0 0 8px 0", fontSize: "0.85rem", color: "#616061", fontWeight: 700, textTransform: "uppercase" }}>
                        Descripción
                    </p>
                    <p style={{ margin: 0, fontSize: "0.95rem", color: "#1d1c1d", lineHeight: 1.45 }}>
                        {workspace.workspace_description || "Sin descripción proporcionada."}
                    </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div style={{ background: "#fbfbfb", padding: "10px 12px", borderRadius: "6px", border: "1px solid #ebebeb" }}>
                        <span style={{ display: "block", fontSize: "0.78rem", color: "#616061" }}>Miembros</span>
                        <strong style={{ fontSize: "1.1rem", color: "#1d1c1d" }}>
                            {workspace.workspace_members_count || 1}
                        </strong>
                    </div>

                    <div style={{ background: "#fbfbfb", padding: "10px 12px", borderRadius: "6px", border: "1px solid #ebebeb" }}>
                        <span style={{ display: "block", fontSize: "0.78rem", color: "#616061" }}>Creado el</span>
                        <strong style={{ fontSize: "0.88rem", color: "#1d1c1d" }}>
                            {formattedDate}
                        </strong>
                    </div>
                </div>

                <div style={{ fontSize: "0.78rem", color: "#8c8c8c", wordBreak: "break-all" }}>
                    ID: <code>{workspace.workspace_id}</code>
                </div>

                <div className="modal-actions" style={{ marginTop: "8px" }}>
                    <button
                        type="button"
                        className="modal-cancel-btn"
                        onClick={onClose}
                        style={{ width: "100%" }}
                    >
                        Cerrar detalle
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default WorkspaceDetailModal;
