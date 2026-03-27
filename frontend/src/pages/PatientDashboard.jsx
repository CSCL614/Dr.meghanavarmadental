import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function PatientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.get(`/appointments/patient/${user.id}`).then((r) => setAppointments(r.data));
  }, [user]);

  return (
    <section className="section py-12">
      <h1 className="text-3xl font-bold">Patient Dashboard</h1>
      <p className="mt-2">Upcoming appointments and visit history.</p>
      <div className="mt-6 space-y-3">
        {appointments.map((a) => (
          <div key={a.id} className="rounded-xl bg-white p-4 shadow">
            {a.date} • {a.time_slot} • {a.status}
          </div>
        ))}
      </div>
    </section>
  );
}
