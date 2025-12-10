import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./authContext";
import LayoutPublic from "../layout/LayoutPublic";

const About = () => {
  // 👈 Obtén la información del usuario logueado
  const { user, logout } = useAuth();

  return (
    <div>
      <LayoutPublic />
      {/* --- Encabezado con el nombre del usuario --- */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "10px",
          borderBottom: "1px solid #ccc",
        }}
      >
        {user ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 15px",
              background: "#f0f4ff",
              borderRadius: "12px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <span style={{ fontWeight: "600", color: "#3f51b5" }}>
              ¡Hola, {user.name}!
            </span>

            <button
              onClick={logout}
              style={{
                background: "#ff5252",
                color: "white",
                border: "none",
                padding: "5px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <Link to="/login">Iniciar Sesión</Link>
        )}
      </div>

      <h2>Bienvenido a la página About</h2>
    </div>
  );
};

export default About;
