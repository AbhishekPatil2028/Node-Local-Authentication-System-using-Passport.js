const User = require("../models/user.model");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
  try {
    console.log(req.body.password);
    const {
      fullname,
      username,
      password,
      contact,
      birthdate,
      gender,
      education,
      passoutYear,
      address,
    } = req.body;
    console.log(req.body);
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      fullname,
      username,
      contact,
      birthdate,
      gender,
      education,
      passoutYear,
      address,
      password: hashedPassword,
      resume: req.files.resume ? req.files.resume[0].filename : null,
      photo: req.files.photo ? req.files.photo[0].filename : null,
    });
    await newUser.save();
    req.flash("Registered successfully!");
    return res.status(200).redirect("/login");
  } catch (error) {
    console.log(error);
    req.flash("Registration failed!");
    return res.status(500).redirect("/register");
  }
};

const loginUser = (req, res) => {
  req.flash("success", "Login successful!");
  return res.redirect("/profile");
};

const logoutUser = (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      return res.redirect("/login");
    });
  });
};

module.exports = { registerUser, loginUser, logoutUser };
