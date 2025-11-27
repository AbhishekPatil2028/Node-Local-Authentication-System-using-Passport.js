const express = require("express");
const router = express.Router();
const auth = require("../moddleware/auth")

router.get('/login',(req,res)=>{
    res.render("login",{ messages: req.flash(), error:null })
   
});

router.get('/register',(req,res)=>{
    res.render('register',{messages:req.flash(),error:null})
});

router.get('/dashboard',(req,res)=>{
    if(!req.isAuthenticated()) return res.redirect('/login')
        res.render("dashboard",{user:req.user})
});

// router.get("profile",auth,(req,res)=>{
//     res.render("profile",{user:req.user})
// });
module.exports = router;