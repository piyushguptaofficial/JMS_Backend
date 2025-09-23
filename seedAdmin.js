const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const admin = new Admin({
        username: 'admin',
        password: 'admin123', // will be hashed automatically
    });

    await admin.save();
    console.log("Admin user created");
    process.exit();
    } catch (error) {
    console.error("Error creating admin user:", error.message);
    process.exit(1);
  }
})();