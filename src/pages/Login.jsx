import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./authContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/login";

  const VALID_USERNAME = "Vivi";
  const VALID_PASSWORD = "12345";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      const userData = { name: username };
      login(userData);
      navigate(from, { replace: true });
    } else {
      setError("Credenciales incorrectas..");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e3f2fd, #f8bbd0)",
        padding: "20px",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "15px",
          padding: "25px",
        }}
      >
        <h2 className="text-center mb-4" style={{ fontWeight: "600" }}>
          Iniciar Sesión
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-bold">
              Usuario:
            </label>
            <input
              type="text"
              id="username"
              className="form-control"
              value={username}
              placeholder="Escribe tu usuario"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-bold">
              Contraseña:
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={password}
              placeholder="Ingresa tu contraseña"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p
              className="text-center"
              style={{ color: "red", marginTop: "-5px" }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary w-100 mt-3"
            style={{ padding: "10px", borderRadius: "8px" }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
