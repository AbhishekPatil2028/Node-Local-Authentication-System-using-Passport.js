const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
require("dotenv").config();
const { Schema, model } = require("mongoose");
const connectDB = require("./config/db");
const sessionConfig = require("./config/session");
const initializePassport = require("./config/passport");

const userRoutes = require("./Routes/userRoutes");
const path = require("path");
const pageRoutes = require("./Routes/pageRoutes");

const app = express();
connectDB();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(sessionConfig);
app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

initializePassport(passport);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport Local Strategy
app.use("/", pageRoutes);

app.use("/", userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
