// Nome do arquivo: app/layout.jsx
import React from "react";
import Script from "next/script";
import "./globals.css";

// Metadados para SEO
export const metadata = {
  title: "Tec Smile",
  description: "Seu Sorriso, Nossa Paixão.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* 'children' será a página específica (ex: a Home ou o Dashboard) */}
        {children}

        {/* Carrega o JS do Bootstrap globalmente usando o componente Script do Next.js */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
