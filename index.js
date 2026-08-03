const express = require("express");

const cors = require("cors")

// const db = require("./db")
const connectDB = require("./db")
const User = require("./models/User")
const ProjectRouters = require("./project")
const BlogRouters = require("./blog")
const authRouters = require("./auth")

const { verifyToken } = require("./authMiddleware")
require("dotenv").config();

const app = express()

app.use(cors());

app.use(express.json())

app.use("/api", authRouters)
app.use("/api/project", ProjectRouters)
app.use("/api/blog", BlogRouters)
app.post("/adduser", async (req, res) => {
    try {
        const { name, age, city } = req.body;

        if (!name || !age || !city) {
            return res.status(400).json({
                message: "All Fileds Are Required"
            })
        }
        const user = await User.create({
            name, age, city
        })
        res.status(201).json({
            message: "User Added Successfully",
            data: user
        });
    }
    catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
})

app.get("/adduser", async (req, res) => {
    try {

        const users = await User.find()
        res.json({
            message: "Successfully Fetched",
            data: users
        });
    } catch (err) {

        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }
})


app.patch("/adduser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, age, city } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, age, city },
            { returnDocument: 'after' }
            // { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Successfully Updated",
            data: updatedUser
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
});
app.delete("/adduser/:id", async (req, res) => {
    try {
        console.log("What the Value", req.params)
        const { id } = req.params;

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Successfully Deleted"
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });
    }
});
const port = 3003;

app.get("/home", (req, res) => {
    res.send("Hello Bhai kem che mota bhai")
})

app.get("/about", (req, res) => {
    res.send("This is About Page ghare ja ne ")
})
// console.log("Safwan bhai")
connectDB()
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})