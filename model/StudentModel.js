
const mongoose = require("mongoose");


const studentsSchema =new mongoose.Schema({
  name: {
    type: String,
    required: [true, "please enter the name"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  
   
    minLength: [5, "email must have 5 characters"],
    lowercase: true,
  },
  phone: {
    type: Number,
    required: true,
    minlength: 30,
    maxlength: 100,
  },
  dob: {
    type:String,
    required:true
  },
  gender: {
    type: String,
    required: true,
  },
  course:{
    type:String,
    required:true

  }

  
},{
    Timestamps:true
});

module.exports=mongoose.model("student",studentsSchema);
