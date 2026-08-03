const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const db = require("./db");
const Admin = require("./models/Admin")


const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All Fields Are Required"
            })
        }
        const existingAdmin = await Admin.findOne({ email })

        if (existingAdmin) {
            return res.status(400).json({
                message: "Email is already taken"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({
            name,
            email,
            password: hashedPassword
        });
        res.status(201).json({
            message: "Admin Successfully Created",
            data: admin
        });
    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
})


router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email or Password is Required"
            });
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, admin.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        const token = jwt.sign(
            {
                id: admin._id,
                email: admin.email,
                name: admin.name
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "24h"
            }
        );

        res.json({
            message: "Login Successful",
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
});
router.get("/login", async (req, res) => {
    try {

        const admins = await Admin.find();
        // console.log("ddddddddd", admins)
        res.json({
            message: "Fetched Successfully",
            data: admins
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
});


module.exports = router;