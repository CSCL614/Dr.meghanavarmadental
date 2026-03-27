const sequelize = require("../config/db");
const User = require("./User");
const Doctor = require("./Doctor");
const Clinic = require("./Clinic");
const Service = require("./Service");
const Appointment = require("./Appointment");
const Testimonial = require("./Testimonial");
const Blog = require("./Blog");
const Faq = require("./Faq");
const Contact = require("./Contact");
const Gallery = require("./Gallery");

Clinic.hasMany(Doctor, { foreignKey: "clinic_id" });
Doctor.belongsTo(Clinic, { foreignKey: "clinic_id" });

User.hasMany(Appointment, { foreignKey: "patient_id" });
Appointment.belongsTo(User, { foreignKey: "patient_id", as: "patient" });

Doctor.hasMany(Appointment, { foreignKey: "doctor_id" });
Appointment.belongsTo(Doctor, { foreignKey: "doctor_id" });

Service.hasMany(Appointment, { foreignKey: "service_id" });
Appointment.belongsTo(Service, { foreignKey: "service_id" });

Clinic.hasMany(Appointment, { foreignKey: "clinic_id" });
Appointment.belongsTo(Clinic, { foreignKey: "clinic_id" });

User.hasMany(Blog, { foreignKey: "author_id" });
Blog.belongsTo(User, { foreignKey: "author_id", as: "author" });

Doctor.hasMany(Gallery, { foreignKey: "doctor_id" });
Gallery.belongsTo(Doctor, { foreignKey: "doctor_id" });

module.exports = {
  sequelize,
  User,
  Doctor,
  Clinic,
  Service,
  Appointment,
  Testimonial,
  Blog,
  Faq,
  Contact,
  Gallery
};
