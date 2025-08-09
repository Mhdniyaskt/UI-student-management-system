var express = require('express');
const userController=require('../controller/userController');


var router = express.Router();

router.get('/signup',userController.signUp)
router.post('/signup',userController.postsignup)

router.get('/login',userController.login)
router.post('/login',userController.loginpost)
               
router.get('/',userController.homePage)



router.get('/logout',userController.logout)

module.exports = router;
