const mongoose = require("mongoose")

const project = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description:
    {
        type: String
    },
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"], default: "Pending"
    },
    category: String,
    thumbnail: String,
    startDate: Date,
    endData: Date
}, {
    timestamps: true
})


module.exports = mongoose.model("Project", project)