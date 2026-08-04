const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const db = require("./db");
const Admin = require("./models/Admin")
const sendResetEmail = require("./mailer")

const { verifyToken } = require("./authMiddleware")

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

router.patch("/login/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and Email is Required"
            })
        }

        const UpdateAdmin = await Admin.findByIdAndUpdate(
            id, { name, email },
            // { new: true }
            { returnDocument: 'after' }

        )

        if (!UpdateAdmin) {
            return res.status(400).json({
                message: "Admin Name and Email Required",
                data: UpdateAdmin
            })
        }
        res.json({
            message: "Successfully Update name and Email",
            data: UpdateAdmin
        })
    } catch (err) {
        console.error("Error", err)

        res.status(500).json({
            message: "Server Error"
        })
    }
})

router.delete("/login/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const AdminDelete = await Admin.findByIdAndDelete(id)


        if (!AdminDelete) {
            return res.status(400).json({
                message: "Admin Not Found"
            })
        }
        res.json({
            message: "Admin Deleted Successfully"
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

})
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


router.post("/change-password", verifyToken, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Current and New Password Required"
            })
        }

        const admin = await Admin.findById(req.user.id)


        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }
        const isMatch = await bcrypt.compare(currentPassword, admin.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Current Password is incorrect" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        admin.password = hashedPassword;
        await admin.save();

        res.status(200).json({ message: "Password Changed Successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error" });
    }
})
router.post("/forget-password", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({ message: "No admin found with this email" });
        }

        // Short-lived reset token — sirf 15 min ke liye valid
        const resetToken = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const resetLink = `http://localhost:5176/reset-password/${resetToken}`;

        await sendResetEmail(admin.email, resetLink);

        res.status(200).json({ message: "Reset link sent to your email" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error" });
    }
});
module.exports = router;