const student=require('../model/StudentModel')



module.exports.addstudent= (req, res) => {
  try {
    if (req.session.admin) {
       return res.render("student/addOredit");
    }else{
      return res.status(200).redirect("/admin/");

    }
   
  } catch (error) {
    console.log("error accur on addstudent page", error);
  }
};
module.exports.Postaddstudent= async(req, res) => {
  try {
    
    const std= {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.number,
    dob: req.body.dob,
    gender: req.body.gender,
    course: req.body.Course,
  }
      console.log(req.body)
       const { _id } = req.body
  if (_id == ''){
     const result = await student.insertMany(std);
        if (result)
           
            return res.status(200).redirect("/admin/admin-page")
        
}else
  console.log("working else block")
    // Book.findByIdAndUpdate(_id, book)
    //   .then(data => res.redirect('/books'))
    //   .catch(err => console.log('error during update operation:\n', err))

  } catch (error) {
    console.log("error accur on addstudent page", error);
  }
}

  
 