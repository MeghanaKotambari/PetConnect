const express = require("express");
const { login, register, logout } = require("../controllers/auth.controller");
const isAuthenticated = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/login").post(login);
router.route("/register").post(register);
router.route("/logout").get(logout);

module.exports = router;
