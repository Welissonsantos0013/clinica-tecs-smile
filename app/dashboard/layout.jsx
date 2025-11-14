import React from "react";
import { Sidebar } from "../components/dashboard/sidebar"; // Supondo que você tenha ou criará este componente

/**
 * Layout para as páginas do dashboard.
 * Inclui uma barra lateral e uma área principal para o conteúdo.
 * @param {{ children: React.ReactNode }} props
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Você pode criar e estilizar um componente de menu lateral aqui */}
      <Sidebar />
      <div className="flex-grow-1">
        {/* O 'children' será o conteúdo de `app/dashboard/page.jsx` */}
        <main className="p-4 p-md-5">{children}</main>
      </div>
    </div>
  );
}
