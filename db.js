const mysql = require("mysql2")


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "my_prc"
});


db.connect((err) => {
    if (err) {
        console.log("Database not connected")
        console.log(err);
    }
    else {
        console.log("Database connected bhai")
    }
})

module.exports = db;