import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import About from "./About";
// ... otras importaciones
import LayoutPublic from "../layout/LayoutPublic"; 
import NotFound from "./NotFound";
// Importamos el componente de protección
import ProtectedRoute from "./ProtectedRoute"; 
// Importamos un componente de Login (asume que lo has creado)
import Login from "./Login"; 



import Post, { loaderPost } from "./Post";
import Blog, { loaderBlogs } from "./Blog";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <LayoutPublic/>, // Este es el Layout general
        errorElement: <NotFound/>,
        children: [
            // Rutas Públicas (accesibles sin login)
            { path: "/", element: <Home/> },
            { path: "/login", element: <Login/> }, // Agrega la ruta de Login

            
        ]
    },
    
    // **BLOQUE DE RUTAS PROTEGIDAS**
    {
        // Usa el ProtectedRoute como el elemento padre
        element: <ProtectedRoute redirectTo="/login" />, 
        
        
        children: [
            // CUALQUIER RUTA DENTRO DE ESTE ARRAY ESTARÁ PROTEGIDA
             { path: "/about", element: <About/> },
           { path: "/blog", element: <Blog/>, loader: loaderBlogs },
            { path: "/blog/:id", element: <Post/>, loader: loaderPost },
            
        ]
    }
]);