

const profileAuth  =(req,res)=>{
    if(!req.isAuthenticated()){
        return res.status(401).json({message:"Unauthorized"});
    }
    res.render("profile",{user:req.user})
    
}

module.exports = profileAuth