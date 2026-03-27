import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PatientDashboard from "./pages/PatientDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageAppointments from "./pages/admin/ManageAppointments";
import ManageDoctors from "./pages/admin/ManageDoctors";
import NotFound from "./pages/NotFound";
import { LoginPage, RegisterPage } from "./components/AuthPages";
import { useAuth } from "./context/AuthContext";

function Protected({ children, admin = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="section py-10">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Helmet><meta name="description" content="Top dental clinic website for India" /><script>{`window.GA_MEASUREMENT_ID = "G-XXXXXXXXXX";`}</script></Helmet>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<Protected><PatientDashboard /></Protected>} />
        <Route path="/admin" element={<Protected admin><AdminDashboard /></Protected>} />
        <Route path="/admin/appointments" element={<Protected admin><ManageAppointments /></Protected>} />
        <Route path="/admin/doctors" element={<Protected admin><ManageDoctors /></Protected>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppButton />
      <Footer />
      <Toaster position="top-right" />
    </>
  );
}
