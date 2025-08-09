const mongoose=require('mongoose')

module.exports.connectDB=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/SMS")
        
    } catch (error) {
        console.log("connection failed",error);
    }
}