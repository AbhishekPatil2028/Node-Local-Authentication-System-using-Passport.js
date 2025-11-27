const mongoose = require('mongoose');
console.log("hi2")
const connectDB = async ()=>{

    await mongoose.connect(process.env.MONGOOSE_URL)
    .then(()=>console.log('MongoDb connected'))
    .catch((err)=>console.error("MongoDB connection error",err));
}


module.exports = connectDB;
