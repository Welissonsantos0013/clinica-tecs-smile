"use client";

import React from "react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, Activity, Calendar, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const user = { full_name: "Doutor" };

const stats = [
  {
    title: "Consultas Hoje",
    value: "8",
    icon: Clock,
    color: "from-blue-400 to-cyan-400",
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
  },
  {
    title: "Pacientes Ativos",
    value: "256",
    icon: Activity,
    color: "from-green-400 to-emerald-400",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
  },
  {
    title: "Orçamentos Pendentes",
    value: "12",
    icon: Calendar,
    color: "from-yellow-400 to-amber-400",
    bgColor: "bg-yellow-100",
    textColor: "text-yellow-600",
  },
  {
    title: "Procedimentos Realizados",
    value: "32",
    icon: CheckCircle,
    color: "from-purple-400 to-pink-400",
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
  },
];

const recentAppointments = [
  {
    id: 1,
    patient_name: "Ana Silva",
    procedure_type: "Limpeza",
    dentist_name: "Carlos",
    appointment_time: "14:30",
    appointment_date: new Date(),
    status: "confirmada",
  },
  {
    id: 2,
    patient_name: "João Costa",
    procedure_type: "Avaliação",
    dentist_name: "Mariana",
    appointment_time: "15:00",
    appointment_date: new Date(),
    status: "agendada",
  },
];

const pendingBudgets = [
  {
    id: 1,
    patient_name: "Beatriz Lima",
    procedures: [1, 2],
    total_amount: 1250.0,
  },
  {
    id: 2,
    patient_name: "Ricardo Souza",
    procedures: [1],
    total_amount: 800.5,
  },
];
// --- FIM DOS DADOS DE EXEMPLO ---

export default function DashboardPage() {
  // No futuro, você usaria um hook como o useDashboardData() aqui.
  // Por enquanto, usamos os dados de exemplo acima.

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bem-vindo ao TecSmile, {user?.full_name?.split(" ")[0] || "Usuário"}!
        </h1>
        <p className="text-gray-600">
          Aqui está um resumo das atividades da clínica
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`}
            />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-none">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <CardTitle>Próximas Consultas</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {recentAppointments.length > 0 ? (
              <div className="space-y-4">
                {recentAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {appointment.patient_name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {appointment.procedure_type || "Consulta"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Dr(a). {appointment.dentist_name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-600">
                        {appointment.appointment_time}
                      </p>
                      <p className="text-sm text-gray-600">
                        {format(
                          new Date(appointment.appointment_date),
                          "dd/MM/yyyy"
                        )}
                      </p>
                      <span
                        className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                          appointment.status === "confirmada"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Nenhuma consulta agendada</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-lg border-none">
          <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <CardTitle>Orçamentos Pendentes</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Lógica para orçamentos pendentes aqui */}
            <div className="text-center py-8 text-gray-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>Nenhum orçamento pendente</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
