const express = require("express");

const cors = require("cors")

const db = require("./db")

const app = express()

app.use(cors());

app.use(express.json())

app.post("/adduser", (req, res) => {
    const { name, age, city } = req.body;


    if (!name || !age || !city) {
        return res.status(400).json({
            message: "All Fileds Are Required"
        })
    }

    const sql = "INSERT INTO users (name,age,city) VALUES (?,?,?)"
    db.query(sql, [name, age, city], (err, result) => {
        if (err) {
            console.log("Error", err)
        }
        else {
            res.json({
                message: "Successfully Added"
            })
        }
    })
})

app.get("/adduser", (req, res) => {
    const sql = " select * from users";

    db.query(sql, (err, result) => {
        if (err) {
            console.log("Error", err);
        }
        else {
            res.json({
                message: "Successfully Fetched",
                data: result
            })
        }
    })
})


app.patch("/adduser/:id", (req, res) => {
    const id = req.params.id;
    const { name, age, city } = req.body;

    const sql = "UPDATE users SET name = ?, age = ?, city = ? WHERE id = ?";

    db.query(sql, [name, age, city, id], (err, result) => {
        if (err) {
            console.log("Error", err)
        }
        else {
            res.json({
                message: "Successfully Updated"
            })
        }
    })
})

app.delete("/adduser/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM users WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log("Error", err)
        }
        else {
            res.json({
                message: "Successfully Deleted"
            })
        }
    })
})
const port = 3003;

app.get("/home", (req, res) => {
    res.send("Hello Bhai kem che mota bhai")
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})