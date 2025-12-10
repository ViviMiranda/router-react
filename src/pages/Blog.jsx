import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useAuth } from "./authContext"; //  Importa el hook de autenticación
import LayoutPublic from "../layout/LayoutPublic";

const Blog = () => {
  //  Obtén la información del usuario logueado
  const { user, logout } = useAuth();

  // El resto de la lógica de carga sigue igual
  const { blogs } = useLoaderData();
  // console.log(blogs); // Ya no es necesario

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
          <>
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
          </>
        ) : (
          <Link to="/login">Iniciar Sesión</Link>
        )}
      </div>

      {/* --- Contenido de la lista de blogs --- */}

      <h2>Lista de Blogs</h2>
      <ul>
        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <li key={blog.id}>
              <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
            </li>
          ))
        ) : (
          <li>No blogs found</li>
        )}
      </ul>
    </div>
  );
};

export default Blog;

export const loaderBlogs = async () => {
  // Puedes verificar la autenticación aquí si quieres proteger la ruta
  // const { isAuthenticated } = useAuth(); // No se puede usar hooks en loaders, pero sí acceder a localStorage o cookies

  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const blogs = await data.json();
  return { blogs };
};
