const express = require("express")
const blogs = require("./models/Blogs")

const router = express.Router()

router.post("/newblogs", async (req, res) => {
    try {
        const { title, excerpt, content, category, thumbnail, author, status } = req.body

        if (!title) {
            return res.status(400).json({
                message: "Title is Required"
            })
        }

        const newBlog = await blogs.create({
            title, excerpt, content, category, thumbnail, author, status
        })
        res.status(201).json({
            message: "Blog Created Successfully",
            data: newBlog
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Server Error"
        })
    }
})

router.get("/GetBlogs", async (req, res) => {
    try {
        const GetBlogs = await blogs.find({ status: "Published" })
        res.json({
            message: "Data Fetch Successfully",
            data: GetBlogs
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Server Error"
        })
    }
})

router.get("/GetAllBlogs", async (req, res) => {
    try {
        const GetBlogs = await blogs.find()
        res.json({
            message: "All Blogs Fetched",
            data: GetBlogs
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Server Error" })
    }
})

router.patch("/UpdateStatus/:id", async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body  // "published" ya "draft"

        if (!["Published", "Draft"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" })
        }

        const updatedBlog = await blogs.findByIdAndUpdate(
            id,
            { status },
            { returnDocument: 'after' }
            // { new: true }

        )

        if (!updatedBlog) {
            return res.status(404).json({ message: "Blog not found" })
        }
        res.json({
            message: `Blog ${status} successfully`,
            data: updatedBlog
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Server Error" })
    }
})

router.patch("/BlogUpdate/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, excerpt, content, category, thumbnail, author, status } = req.body

        const UpdateBlg = await blogs.findByIdAndUpdate(
            id,
            { title, excerpt, content, category, thumbnail, author, status },
            // { returnDocument: 'after' }
            { new: true }
        )
        if (!UpdateBlg) {
            return res.status(404).json({
                message: "Blog not Found",
                data: UpdateBlg
            })
        }
        res.json({
            message: "Successfully Updated",
            data: UpdateBlg
        });
    } catch (err) {
        console.error("Error", err)

        res.status(500).json({
            message: "Server Error"
        })
    }
})

module.exports = router;