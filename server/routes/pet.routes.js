const express = require("express");
const {
  createpost,
  getallposts,
  getpostbyId,
} = require("../controllers/pet.controlleer");
// const isAuthenticated = require("../middleware/authMiddleware");
const router = express.Router();
router.route("/createpost").post(createpost);
router.route("/getallposts").get(getallposts);
router.route("/getpostbyId/:id").get(getpostbyId);
module.exports = router;
