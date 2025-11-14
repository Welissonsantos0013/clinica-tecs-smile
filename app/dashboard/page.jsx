"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // Lógica de login aqui
    console.log("Login com:", { email, password });
    router.push("/dashboard/scheduling");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // Lógica de registro aqui
    console.log("Registro com:", { email, password });
    router.push("/dashboard/scheduling");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center">Acesse sua Conta</h2>
              <form>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Senha
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    onClick={handleLogin}
                  >
                    Login
                  </button>
                  <Link href="/register" className="btn btn-secondary">
                    Registrar
                  </Link>
                </div>
              </form>
              <div className="mt-3 text-center">
                <Link href="/">Voltar para a Home</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
