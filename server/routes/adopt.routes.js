const express = require("express");
const { adopt } = require("../controllers/adopt.controller");
// const isAuthenticated = require("../middleware/authMiddleware");
const router = express.Router();
router.route("/adopt/:petId").post(adopt);
module.exports = router;
