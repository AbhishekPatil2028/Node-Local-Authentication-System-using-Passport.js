const mongoose = require("mongoose");
const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  fullname: String,
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  contact: String,
  birthday: Date,
  gender: String,
  education: String,
  passoutYear: Number,
  address: String,
  resume: String,
  resume: String,
  photo: String,
});

const User = model("User", userSchema);

module.exports = User;
