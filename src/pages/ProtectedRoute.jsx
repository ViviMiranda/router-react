import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom"; // 👈 Importa useLocation
import { useAuth } from "./authContext";

const ProtectedRoute = ({ redirectTo = "/login" }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation(); //  Obtiene la ubicación actual (la ruta protegida)

  if (!isAuthenticated) {
    // Si no está autenticado, lo redirige a /login.
    // **IMPORTANTE:** Usa la propiedad `state` para pasar la ruta actual (`location`)
    // a la página de login.
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{ from: location }} //  Guarda la ubicación en el estado
      />
    );
  }

  // Si está autenticado, renderiza el contenido
  return <Outlet />;
};

export default ProtectedRoute;
