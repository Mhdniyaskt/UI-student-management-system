var express = require('express');
const adminCtroller = require('../controller/adminController');
const { addstudent, Postaddstudent } = require('../controller/studentController');
var router = express.Router();
const{verifyAdmin, loginverifyAdmin}=require('../middleware/adminverify')
router.get('/',loginverifyAdmin,adminCtroller.login);
router.post('/login',adminCtroller.Postlogin);
router.get('/admin-page',verifyAdmin,adminCtroller.adminpage)

router.get('/admin-edit/:id',adminCtroller.adminedit)
router.get('/logout',adminCtroller.logout)

router.post("/admin-edit",adminCtroller.edit)

router.get('/admin-useradd',adminCtroller.useraddadmin)
router.post('/admin-useradd',adminCtroller.PostadminUseradd)

router.post('/delete/:id',adminCtroller.deleteuser)


router.get('/add-student',addstudent)
router.post('/add-student',Postaddstudent)
module.exports = router;