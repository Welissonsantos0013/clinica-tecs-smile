"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPatients() {
      try {
        const response = await fetch("/api/patients");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPatients(data);
      } catch (error) {
        setError(error);
        console.error("Error fetching patients:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Carregando pacientes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-danger" role="alert">
          Erro ao carregar pacientes: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center">Página de Pacientes</h2>
              <p className="text-center">
                Aqui você pode gerenciar as informações dos pacientes.
              </p>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <Link href="/dashboard/patients/new" className="btn btn-primary">
                  Adicionar Novo Paciente
                </Link>
                <Link href="/dashboard" className="btn btn-secondary">
                  Voltar ao Dashboard
                </Link>
              </div>
              {patients.length === 0 ? (
                <div className="alert alert-info text-center" role="alert">
                  Nenhum paciente cadastrado ainda.
                </div>
              ) : (
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Nome</th>
                      <th scope="col">Email</th>
                      <th scope="col">Telefone</th>
                      <th scope="col">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map((patient) => (
                      <tr key={patient.id}>
                        <td>{patient.id}</td>
                        <td>{patient.name}</td>
                        <td>{patient.email}</td>
                        <td>{patient.phone}</td>
                        <td>
                          <button className="btn btn-sm btn-info me-2">Ver</button>
                          <button className="btn btn-sm btn-warning me-2">Editar</button>
                          <button className="btn btn-sm btn-danger">Excluir</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
