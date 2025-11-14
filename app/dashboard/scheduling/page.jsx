"use client";
import React from "react";
import Link from "next/link";

export default function SchedulingPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center">
                Agendamento de Consultas e Exames
              </h2>
              <form>
                <div className="mb-3">
                  <label htmlFor="appointment-type" className="form-label">
                    Tipo de Agendamento
                  </label>
                  <select className="form-select" id="appointment-type">
                    <option>Consulta</option>
                    <option>Exame</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="date" className="form-label">
                    Data
                  </label>
                  <input type="date" className="form-control" id="date" />
                </div>
                <div className="mb-3">
                  <label htmlFor="time" className="form-label">
                    Hora
                  </label>
                  <input type="time" className="form-control" id="time" />
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Agendar
                  </button>
                </div>
              </form>
              <div className="mt-3 text-center">
                <Link href="/dashboard">Voltar ao Dashboard</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
