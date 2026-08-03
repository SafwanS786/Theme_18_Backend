const mongoose = require("mongoose")

const Blog = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    excerpt: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
    },
    author: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    }
},

    {
        timestamps: true
    })

module.exports = mongoose.model("Blogs", Blog)