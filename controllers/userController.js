const User = require('../models/user.model');
const bcrypt = require('bcrypt');


const registerUser = async(req,res)=>{
    try{
        console.log(req.body.password)
 const {username,password } = req.body;
 const hashedPassword = await bcrypt.hash(password,10);
 const newUser = new User({username,password:hashedPassword});
 await newUser.save();
 req.flash("Registered successfully!");
 return res.status(200).redirect("/login")
    }catch(error){
        console.log(error);
        req.flash("Registration failed!")
        return res.status(500).redirect("/register")
    }
} 

const loginUser = (req,res)=>{
    
    // res.json({messages:"Login successful",user:req.user});
      req.flash("success", "Login successful!");
    return res.redirect("/profile");
}

const logoutUser = (req, res, next) => {
    req.logout(function (err) {
        if (err) return next(err);

        req.session.destroy(() => {
            res.clearCookie("connect.sid");  // delete session cookie
            return res.redirect("/login");   
        });
    });
};

module.exports ={registerUser,loginUser,logoutUser}