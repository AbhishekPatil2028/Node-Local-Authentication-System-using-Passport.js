const express = require("express");
const passport = require("passport");
const upload = require("../moddleware/upload");

const router = express.Router();

const {
  registerUser,
  loginUser,
  logoutUser,
} = require("../controllers/userController");

const profileAuth = require("../moddleware/auth");
router.post(
  "/register",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "photo", maxCount: 1 },
  ]),
  registerUser
);
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
  })
);
router.get("/logout", logoutUser);
router.get("/profile", profileAuth);

module.exports = router;
