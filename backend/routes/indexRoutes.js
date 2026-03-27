const express = require("express");
const multer = require("multer");
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const c = require("../controllers/indexController");

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/appointments/book", auth, c.bookAppointment);
router.get("/appointments/:id", auth, c.getAppointment);
router.get("/appointments/patient/:patientId", auth, c.getPatientAppointments);
router.put("/appointments/:id/status", auth, isAdmin, c.updateAppointmentStatus);
router.delete("/appointments/:id", auth, isAdmin, c.deleteAppointment);

router.get("/doctors", c.listDoctors);
router.get("/doctors/:id", c.getDoctor);
router.post("/doctors", auth, isAdmin, upload.single("photo"), c.createDoctor);
router.put("/doctors/:id", auth, isAdmin, upload.single("photo"), c.updateDoctor);

router.get("/services", c.listServices);
router.post("/services", auth, isAdmin, c.createService);
router.put("/services/:id", auth, isAdmin, c.updateService);

router.get("/clinics", c.listClinics);
router.get("/clinics/:id", c.getClinic);

router.get("/blogs", c.listBlogs);
router.get("/blogs/:slug", c.getBlogBySlug);
router.post("/blogs", auth, isAdmin, upload.single("thumbnail"), c.createBlog);

router.get("/testimonials", c.listTestimonials);
router.post("/testimonials", c.createTestimonial);
router.put("/testimonials/:id/approve", auth, isAdmin, c.approveTestimonial);

router.post("/contact", c.createContact);

module.exports = router;
