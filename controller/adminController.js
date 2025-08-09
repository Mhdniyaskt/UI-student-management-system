const admin = require("../model/adminmodel");
const { doHashValidation } = require("../utils/hashing");
const user = require("../model/usermodel");
const { signupvalidator } = require("../middleware/validator");
const { hash } = require("bcrypt");

module.exports.login = (req, res) => {
  try {
    if (req.session.admin) {
      return res.status(200).redirect("/admin/admin-page");
    } else {
      const error = req.session.error || null;
      req.session.error = null;
      res.render("admin/adminlogin", { error });
    }
  } catch (error) {
    console.log("error accur on adminlogin page", error);
  }
};

module.exports.adminpage = (req, res) => {
  try {
    user
      .find()
      .lean()
      .then((data) => {
        res.render("admin/adminpage", { admin: true, users: data });
      })
      .catch((err) => console.log("error during fetching operation:\n", err));
  } catch (error) {}
};

module.exports.Postlogin = async (req, res) => {
  try {
    const { name, password } = req.body;

    const existingname = await admin.findOne({ name });
    if (!existingname) {
      req.session.error = "admin not existing";
      return res.status(400).redirect("/admin");
    }
    const result = await doHashValidation(password, existingname.password);

    if (result) {
      req.session.admin = existingname;
      console.log(req.session.admin);

      return res.status(200).redirect("/admin/admin-page");
    } else {
      return res.status(400).redirect("/admin");
    }
  } catch (error) {
    console.log("error accur on post login page", error);
  }
};
module.exports.useraddadmin = (req, res) => {
  try {
     if (req.session.admin) {
       return res.render("admin/adminUserAdd");
    }else{
      return res.status(200).redirect("/admin/");

    }
    
    
  } catch (error) {}
};
module.exports.PostadminUseradd = async (req, res) => {
  try {
    console.log(req.body);
    const { name, email, number, password } = req.body;
    if (!name.trim() || !email || !password.trim()) {
      return res.status(400).redirect("/admin/admin-useradd");
    }

    //  const { error } = signupvalidator.validate({ email, password });

    //  if (error) {

    //    return res.status(400).redirect("/admin/admin-useradd");
    //  }

    const existingemail = await user.findOne({ email: email });

    if (existingemail) {
      return res.status(400).redirect("/admin/admin-useradd");
    }

    const hashedPassword = await hash(password, 10);

    const newuser = {
      name,
      email,
      phone: number,
      password: hashedPassword,
    };

    const result = await user.insertMany(newuser);
    if (result) {
      return res.status(200).redirect("/admin/admin-page");
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports.adminedit = (req, res) => {
  user
    .findById(req.params.id)
    .lean()
    .then((data) => res.render("admin/adminEdit", { users: data }))
    .catch((err) => console.log("error while retrieving the record:\n", err));
};

module.exports.edit = async (req, res) => {
  try {
    const usr = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.number,
      password: req.body.password,
    };
    const { _id } = req.body;

    await user
      .findByIdAndUpdate(_id, usr)
      .then((data) => res.redirect("/admin/admin-page"))
      .catch((err) => console.log("error during update operation:\n", err));
  } catch (error) {
    console.log(error);
  }
};

module.exports.logout = (req, res) => {
  try {
    req.session.destroy();
    res.redirect("/admin");
  } catch (error) {}
};

module.exports.deleteuser = (req, res) => {
  try {
    user
      .findByIdAndDelete(req.params.id)
      .then((data) => res.redirect("/admin/admin-page"))
      .catch((err) => console.log("error during deletion:\n", err));
  } catch (error) {
    console.log(error);
  }
};
