const express = require("express");
const  passport =require('passport')

const router = express.Router();

const {registerUser,loginUser,logoutUser} = require("../controllers/userController");

const profileAuth = require('../moddleware/auth')
router.post('/register',registerUser);
router.post('/login',passport.authenticate('local',{
    successRedirect:"/dashboard",
    failureRedirect:"/login"
}));
router.get('/logout',logoutUser);
router.get('/profile',profileAuth);




module.exports = router;