/*const express = require('express')
const route = express.Router()
const userController = require('../controllers/userController')


route.get('/', userController.showstudent)
route.post('/', userController.createstudent)
route.get('/:id', userController.updatestudents)
route.put('/:id', userController.deletestudents)
module.exports=route*/

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.get('/list', userController.showStudentHTML);       
router.get('/add', userController.addStudentForm);         
router.post('/add', userController.createstudent);         
router.get('/edit/:id', userController.editStudentForm);   
router.post('/update/:id', userController.updatestudents); 
router.post('/delete/:id', userController.deletestudents); 


router.get('/', userController.showstudent);
router.get('/:id', userController.findstudents);

module.exports = router;
