const express = require("express")
const project = require("./models/Project")

const router = express.Router()
router.post("/newproject", async (req, res) => {
    try {
        const { title, description, status, category, thumbnail, startDate, endData } = req.body

        if (!title) {
            return res.status(400).json({
                message: "Title is Required"
            })
        }

        const newproject = await project.create({
            title, description, status, category, thumbnail, startDate, endData
        })
        res.status(201).json({
            message: "Project Created Successfully",
            data: newproject
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Server Error"
        })
    }
})

module.exports = router;