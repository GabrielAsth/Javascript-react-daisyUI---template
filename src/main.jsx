import './index.css'

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './components/navbar/Layout';
import InicioPage from './pages/inicio/Inicio'; 
import HistoricoPage from './pages/Historico/Historico'; 
import PerfilPage from './pages/perfil/Perfil'; 

const router = createBrowserRouter([
  {
    path: "/", 
    element: <Layout />, // Layout
    
    // "children" são as páginas que serão renderizadas dentro do <Outlet> do Layout
    children: [
      {
        path: "/", // Quando a URL for exatamente "/"
        element: <InicioPage />, // Mostra a página de Início
      },
      {
        path: "/historico", 
        element: <HistoricoPage />, 
      },
       {
        path: "/perfil", 
        element: <PerfilPage />, 
      },
      // Adicionar outras rotas aqui
    ],
  },
]);

// 3. Renderiza a aplicação usando o RouterProvider
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);