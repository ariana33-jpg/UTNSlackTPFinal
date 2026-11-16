import React from "react";
import "./HomeMockup.css";

export const HomeMockup = () => {
  return (
    <div className="home-mockup" aria-hidden="true">
      <div className="mockup-header">
        <div className="mockup-traffic-lights">
          <span className="mockup-circle dot-red"></span>
          <span className="mockup-circle dot-yellow"></span>
          <span className="mockup-circle dot-green"></span>
        </div>
        <div className="mockup-search-pill">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span>Buscar en UTN Slack</span>
        </div>
      </div>
      <div className="mockup-body">
        <div className="mockup-sidebar">
          <div className="mockup-workspace-title">
            <span>UTN Workspace</span>
            <span className="mockup-chevron">⌄</span>
          </div>
          <div className="mockup-section-label">Canales</div>
          <div className="mockup-channel active">
            <span className="mockup-hash">#</span> general
          </div>
          <div className="mockup-channel">
            <span className="mockup-hash">#</span> completar-tareas
          </div>
          <div className="mockup-channel">
            <span className="mockup-hash">#</span> entregas-tp
          </div>
        </div>
        <div className="mockup-chat">
          <div className="mockup-msg">
            <div className="mockup-avatar" style={{ backgroundColor: "#36c5f0" }}>A</div>
            <div className="mockup-msg-text">
              <div className="mockup-msg-meta">
                <strong>Ana</strong>
                <span className="mockup-msg-time">10:42 AM</span>
              </div>
              <p>¡Bienvenidos al nuevo espacio de trabajo del equipo! 🚀</p>
            </div>
          </div>
          <div className="mockup-msg">
            <div className="mockup-avatar" style={{ backgroundColor: "#2eb67d" }}>M</div>
            <div className="mockup-msg-text">
              <div className="mockup-msg-meta">
                <strong>Martín</strong>
                <span className="mockup-msg-time">10:45 AM</span>
              </div>
              <p>Ya quedaron creados los canales para el TP Final.</p>
            </div>
          </div>
          <div className="mockup-msg">
            <div className="mockup-avatar" style={{ backgroundColor: "#e01e5a" }}>L</div>
            <div className="mockup-msg-text">
              <div className="mockup-msg-meta">
                <strong>Lucía</strong>
                <span className="mockup-msg-time">10:48 AM</span>
              </div>
              <p>¡Excelente! Ahí me sumo a #completar-tareas 🙌</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeMockup;
