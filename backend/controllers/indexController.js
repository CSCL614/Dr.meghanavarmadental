const {
  Doctor,
  Service,
  Appointment,
  Clinic,
  Blog,
  Testimonial,
  Contact,
  User
} = require("../models");
const sendEmail = require("../utils/sendEmail");

exports.listDoctors = async (req, res) => {
  const where = req.query.specialization
    ? { specialization: req.query.specialization }
    : undefined;
  const data = await Doctor.findAll({ where, include: [{ model: Clinic }] });
  return res.json(data);
};
exports.getDoctor = async (req, res) => {
  const item = await Doctor.findByPk(req.params.id, { include: [Clinic] });
  if (!item) return res.status(404).json({ message: "Doctor not found" });
  return res.json(item);
};
exports.createDoctor = async (req, res) => res.status(201).json(await Doctor.create(req.body));
exports.updateDoctor = async (req, res) => {
  const item = await Doctor.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Doctor not found" });
  await item.update(req.body);
  return res.json(item);
};

exports.listServices = async (_req, res) => res.json(await Service.findAll());
exports.createService = async (req, res) => res.status(201).json(await Service.create(req.body));
exports.updateService = async (req, res) => {
  const item = await Service.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Service not found" });
  await item.update(req.body);
  return res.json(item);
};

exports.bookAppointment = async (req, res) => {
  const payload = { ...req.body, patient_id: req.user.id };
  const appt = await Appointment.create(payload);
  const patient = await User.findByPk(req.user.id);
  await sendEmail({
    to: patient.email,
    subject: "Appointment Booked",
    html: `<p>Your appointment is booked for ${appt.date} ${appt.time_slot}</p>`
  });
  return res.status(201).json(appt);
};
exports.getAppointment = async (req, res) => {
  const item = await Appointment.findByPk(req.params.id, { include: [Doctor, Service, Clinic] });
  if (!item) return res.status(404).json({ message: "Appointment not found" });
  return res.json(item);
};
exports.getPatientAppointments = async (req, res) => {
  const data = await Appointment.findAll({
    where: { patient_id: req.params.patientId },
    include: [Doctor, Service, Clinic]
  });
  return res.json(data);
};
exports.updateAppointmentStatus = async (req, res) => {
  const item = await Appointment.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Appointment not found" });
  await item.update({ status: req.body.status });
  return res.json(item);
};
exports.deleteAppointment = async (req, res) => {
  const item = await Appointment.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Appointment not found" });
  await item.destroy();
  return res.json({ message: "Deleted" });
};

exports.listClinics = async (_req, res) => res.json(await Clinic.findAll());
exports.getClinic = async (req, res) => {
  const item = await Clinic.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Clinic not found" });
  return res.json(item);
};

exports.listBlogs = async (_req, res) => res.json(await Blog.findAll({ order: [["published_at", "DESC"]] }));
exports.getBlogBySlug = async (req, res) => {
  const item = await Blog.findOne({ where: { slug: req.params.slug } });
  if (!item) return res.status(404).json({ message: "Blog not found" });
  return res.json(item);
};
exports.createBlog = async (req, res) => {
  const payload = { ...req.body, author_id: req.user.id };
  const blog = await Blog.create(payload);
  return res.status(201).json(blog);
};

exports.listTestimonials = async (_req, res) =>
  res.json(await Testimonial.findAll({ where: { is_approved: true } }));
exports.createTestimonial = async (req, res) => res.status(201).json(await Testimonial.create(req.body));
exports.approveTestimonial = async (req, res) => {
  const item = await Testimonial.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Testimonial not found" });
  await item.update({ is_approved: true });
  return res.json(item);
};

exports.createContact = async (req, res) => {
  const message = await Contact.create(req.body);
  return res.status(201).json(message);
};
