import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      toast.success("Logged in");
      nav("/dashboard");
    } catch {
      toast.error("Invalid login");
    }
  };
  return (
    <section className="section py-12"><form onSubmit={submit} className="mx-auto max-w-md rounded-xl bg-white p-5 shadow"><h1 className="mb-4 text-2xl font-bold">Login</h1><input className="mb-3 w-full rounded border p-2" name="email" placeholder="Email" onChange={onChange} /><input type="password" className="mb-3 w-full rounded border p-2" name="password" placeholder="Password" onChange={onChange} /><button className="rounded bg-primary px-4 py-2 text-white">Login</button></form></section>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toast.success("Registered");
      nav("/dashboard");
    } catch {
      toast.error("Registration failed");
    }
  };
  return (
    <section className="section py-12"><form onSubmit={submit} className="mx-auto max-w-md rounded-xl bg-white p-5 shadow"><h1 className="mb-4 text-2xl font-bold">Register</h1><input className="mb-3 w-full rounded border p-2" name="name" placeholder="Name" onChange={onChange} /><input className="mb-3 w-full rounded border p-2" name="email" placeholder="Email" onChange={onChange} /><input className="mb-3 w-full rounded border p-2" name="phone" placeholder="Phone" onChange={onChange} /><input type="password" className="mb-3 w-full rounded border p-2" name="password" placeholder="Password" onChange={onChange} /><button className="rounded bg-primary px-4 py-2 text-white">Create Account</button></form></section>
  );
}
