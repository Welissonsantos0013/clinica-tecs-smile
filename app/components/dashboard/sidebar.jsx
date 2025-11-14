"use client";
// app/components/dashboard/sidebar.jsx
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStatus } from "../../../hooks/useAuthStatus";

export function Sidebar() {
  const pathname = usePathname();
  const { isLoggedIn, loading } = useAuthStatus();
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
      style={{ width: "280px" }}
    >
      <Link
        href="/dashboard"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
      >
        <span className="fs-4">Tec Smile</span>
      </Link>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link
            href="/dashboard"
            className={`nav-link ${pathname === "/dashboard" ? "active" : ""}`}
            aria-current="page"
          >
            <svg className="bi me-2" width="16" height="16">
              <use xlinkHref="#home" />
            </svg>
            Home
          </Link>
        </li>
        {loading ? (
          <li>
            <span className="nav-link text-white">Carregando...</span>
          </li>
        ) : (
          isLoggedIn && (
            <li>
              <Link
                href="/dashboard/scheduling"
                className={`nav-link ${
                  pathname === "/dashboard/scheduling" ? "active" : ""
                } text-white`}
              >
                <svg className="bi me-2" width="16" height="16">
                  <use xlinkHref="#speedometer2" />
                </svg>
                Agendamentos
              </Link>
            </li>
          )
        )}
        <li>
          <Link
            href="/dashboard/patients"
            className={`nav-link ${
              pathname === "/dashboard/patients" ? "active" : ""
            } text-white`}
          >
            <svg className="bi me-2" width="16" height="16">
              <use xlinkHref="#table" />
            </svg>
            Pacientes
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/profile"
            className={`nav-link ${
              pathname === "/dashboard/profile" ? "active" : ""
            } text-white`}
          >
            <svg className="bi me-2" width="16" height="16">
              <use xlinkHref="#grid" />
            </svg>
            Perfil
          </Link>
        </li>
      </ul>
      <hr />
      <div className="dropdown">
        <a
          href="#"
          className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          id="dropdownUser1"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt=""
            width="32"
            height="32"
            className="rounded-circle me-2"
          />
          <strong>mdo</strong>
        </a>
        <ul
          className="dropdown-menu dropdown-menu-dark text-small shadow"
          aria-labelledby="dropdownUser1"
        >
          <li>
            <Link className="dropdown-item" href="#">
              exames...
            </Link>
          </li>
          <li>
            <Link className="dropdown-item" href="#">
              Ajustes
            </Link>
          </li>
          <li>
            <Link className="dropdown-item" href="#">
              Usuario
            </Link>
          </li>
          <li>
            <Link className="dropdown-item" href="#">
              equipe de projeto
            </Link>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <Link className="dropdown-item" href="/">
              Sign out
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
