const express = require('express');
const router = express.Router();
const MogoStore = require('connnect-mongo');
const dotenv = require('dotenv');
const connectDB = require('../config/db');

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