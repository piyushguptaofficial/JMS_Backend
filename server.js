const express = require('express');
const router = express.Router();
const MogoStore = require('connect-mongo');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const session = require('express-session');

dotenv.config();
connectDB();

const app = express();
app.use(express.urlencoded({extended: true}));
// app.use(express.json());

//Session Middleware
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MogoStore.create({mongoUrl: process.env.MONGO_URI}),
        cookie: {maxAge: 1000 * 60 * 60 * 2}, // 2 hours
    })
);

app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.send('Server is running at <a href="/admin/login">Admin Login</a>');
});

//Admin Routes
const adminRoutes = require('./routes/adminRoutes');
app.use('/admin', adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});