import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { format } from "date-fns";

export function useDashboardData() {
  const { data: patients = [] } = useQuery({
    queryKey: ["patients"],
    queryFn: () => base44.entities.Patient.list("-created_date"),
    initialData: [],
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["appointments"],
    queryFn: () => base44.entities.Appointment.list("-appointment_date"),
    initialData: [],
  });

  const { data: budgets = [] } = useQuery({
    queryKey: ["budgets"],
    queryFn: () => base44.entities.Budget.list("-created_date"),
    initialData: [],
  });

  const { data: anamneses = [] } = useQuery({
    queryKey: ["anamneses"],
    queryFn: () => base44.entities.Anamnese.list("-created_date"),
    initialData: [],
  });

  const todayAppointments = appointments.filter(
    (apt) => apt.appointment_date === format(new Date(), "yyyy-MM-dd")
  );

  const pendingBudgets = budgets.filter((b) => b.payment_status === "pendente");

  const totalRevenue = budgets
    .filter((b) => b.payment_status === "pago")
    .reduce((sum, b) => sum + (b.total_amount || 0), 0);

  return {
    patients,
    appointments,
    budgets,
    anamneses,
    todayAppointments,
    pendingBudgets,
    totalRevenue,
  };
}
