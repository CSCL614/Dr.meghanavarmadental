const express = require("express");
const rateLimit = require("express-rate-limit");
const auth = require("../middleware/auth");
const { register, login, me } = require("../controllers/authController");

const router = express.Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });

router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.get("/me", auth, me);

module.exports = router;
