import { useState } from "react";
import toast from "react-hot-toast";
import api from "../utils/api";

const steps = ["Service", "Doctor/Clinic", "Date/Slot", "Patient Details", "Confirm"];

export default function AppointmentForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    service_id: "",
    doctor_id: "",
    clinic_id: "",
    date: "",
    time_slot: "",
    notes: "",
    name: "",
    phone: "",
    email: "",
    age: ""
  });

  const change = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const submit = async () => {
    try {
      await api.post("/appointments/book", form);
      toast.success("Appointment booked");
    } catch {
      toast.error("Please login to continue booking");
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <p className="mb-4 text-sm text-slate-500">Step {step + 1}: {steps[step]}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <input className="rounded border p-2" placeholder="Service ID" name="service_id" onChange={change} />
        <input className="rounded border p-2" placeholder="Doctor ID" name="doctor_id" onChange={change} />
        <input className="rounded border p-2" placeholder="Clinic ID" name="clinic_id" onChange={change} />
        <input className="rounded border p-2" type="date" name="date" onChange={change} />
        <input className="rounded border p-2" placeholder="Time Slot" name="time_slot" onChange={change} />
        <input className="rounded border p-2" placeholder="Patient Name" name="name" onChange={change} />
        <input className="rounded border p-2" placeholder="Phone" name="phone" onChange={change} />
        <input className="rounded border p-2" placeholder="Email" name="email" onChange={change} />
        <input className="rounded border p-2" placeholder="Age" name="age" onChange={change} />
      </div>
      <div className="mt-4 flex gap-3">
        <button disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="rounded border px-4 py-2">Back</button>
        {step < 4 ? (
          <button onClick={() => setStep((s) => s + 1)} className="rounded bg-primary px-4 py-2 text-white">Next</button>
        ) : (
          <button onClick={submit} className="rounded bg-accent px-4 py-2 text-white">Confirm Booking</button>
        )}
      </div>
    </div>
  );
}
