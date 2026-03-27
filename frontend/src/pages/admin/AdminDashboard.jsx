export default function AdminDashboard() {
  return (
    <section className="section py-12">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow">Total Appointments: --</div>
        <div className="rounded-xl bg-white p-5 shadow">New Patients: --</div>
        <div className="rounded-xl bg-white p-5 shadow">Revenue: --</div>
      </div>
    </section>
  );
}
