const user = require("../model/usermodel");
const { signupvalidator } = require("../middleware/validator");
const { json } = require("express");
const { hash } = require("bcrypt");
const { doHashValidation } = require("../utils/hashing");


module.exports.signUp = (req, res) => {

  try {
    console.log(req.session.logedIn)
    if(req.session.logedIn){
      console.log("helll")
      res.redirect("/user")

    }else{
 const error = req.session.error || null;
    req.session.error = null;

    res.render("user/signup", { error });
    }
   
  } catch (error) {
    console.log("error accur on signup page", error);
  }
};


module.exports.postsignup = async (req, res) => {
  try {
    const { name, email,number ,password } = req.body;
    if (!name.trim() || !email || !password.trim()) {
      req.session.error = "all fields are required ";
      return res.status(400).redirect("/user/signup");
    }

    const { error } = signupvalidator.validate({ email, password });

    if (error) {
      const result = JSON.stringify(error.details[0].message);

      req.session.error = result;

      return res.status(400).redirect("/user/signup");
    }

    const existingemail =await user.findOne({ email: email });

    if (existingemail) {
      req.session.error = "already exsisting email";
      return res.status(400).redirect("/user/signup");
    }

    const hashedPassword=await hash(password,10)

    const newuser = {
      name,
      email,
      phone:number,
      password:hashedPassword,
    };

    const result = await user.insertMany(newuser);
    if (result){
        req.session.user=newuser
        req.session.logedIn=true
        return res.status(200).redirect("/user")
    }
  } catch (error) {
    console.log("error accur on signup page", error);
  }
};


module.exports.login=(req,res)=>{
 try {
  if( req.session.user){
return res.status(200).redirect('/user')
}else{
const error = req.session.error || null;
    req.session.error = null;

    res.render("user/login", { error });
}
    
  } catch (error) {
    console.log("error accur on login page", error);
  }

}
module.exports.loginpost=async(req,res)=>{
 try {
   const {email,password}=req.body
   console.log(email)

 const existinguser =await user.findOne({email });
    if (!existinguser) {
      req.session.error = "user not existing";
      return res.status(400).redirect("/user/login");
    }
    const result = await doHashValidation(password, existinguser.password);
if(result){
  req.session.user=existinguser

  return res.status(200).redirect('/user')
}else{
   req.session.error = "password is wrong";
   return res.status(400).redirect("/user/login");
}
  } catch (error) {
    console.log("error accur on login page", error);
  }

}

exports. homePage=(req,res)=>{
    try {
 const user=req.session.user
if(user){
 res.render('user/home', {name:user.name}) 
}else{
   return res.status(400).redirect("/user/login");
}
      
    } catch (error) {
        console.log(error)
    }
}

module.exports.logout = (req, res) => {
  try {
    req.session.destroy();
    res.redirect("/user/login");
  } catch (error) {}
};
