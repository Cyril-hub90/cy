
/*const userModel = require("../models/user")

module.exports.showstudent = async (req, res) => {
    const users = await userModel.find()
    res.json(users)
}

module.exports.createstudent = async (req, res) => {
    const users = await userModel.create(req.body)
    res.json(users)
}

module.exports.findstudents = async (req, res) => {
    const users = await userModel.findById(req.params.id)
    res.json(users)
}

module.exports.updatestudents = async (req, res) => {
    const users = await userModel.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.json(updateusers)
}

module.exports.deletestudents = async (req, res) => {
    const users = await userModel.findByIdAndDelete(req.params.id)
    res.json(users)
}*/

const User = require('../models/user');


module.exports.showstudent = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

module.exports.createstudent = async (req, res) => {
    await User.create(req.body);
    res.redirect('/users/list'); 
};

module.exports.findstudents = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
};

module.exports.updatestudents = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.redirect('/users/list'); 
};

module.exports.deletestudents = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/users/list'); 
};


module.exports.showStudentHTML = async (req, res) => {
    const students = await User.find();
    res.render('students', { students });
};

module.exports.addStudentForm = (req, res) => {
    res.render('add'); 
};

module.exports.editStudentForm = async (req, res) => {
    const student = await User.findById(req.params.id);
    res.render('edit', { student });
};
