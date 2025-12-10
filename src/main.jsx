import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './pages/index.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
// Importa el AuthProvider
import { AuthProvider } from './pages/authContext.jsx'; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Envuelve el RouterProvider con el AuthProvider */}
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);