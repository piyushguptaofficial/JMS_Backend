const Admin = require('../models/Admin');
const User = require('../models/User');

exports.getLogin = (req, res) => {
    res.render('login', {error: null});
};

exports.postLogin = async (req, res) => {
    const {username, password} = req.body;
    const admin = await Admin.findOne({username});

    if (!admin || !(await admin.comparePassword(password))){
        return res.render('login', {error: "Invalid credentials"});
    }

    req.session.adminId = admin._id;
    res.redirect('/admin/dashboard');
};

exports.getDashboard = async (req, res) => {
    try {
        const users = await User.find();
        res.render('dashboard', {users});
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/admin/login');
    });
};