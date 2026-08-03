const mongoose = require("mongoose")
const config = require("./config")

const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoURI)

        console.log("MongoDB Connected")
    }
    catch (err) {
        console.log("Not Connected", err)
        process.exit(1)
    }
};
module.exports = connectDB











// 2 Mysql Database Things to connect
// const mysql = require("mysql2")
// // require("dotenv").config()
// const config = require("./config");

// // const db = mysql.createConnection({
// //     host: "localhost",
// //     user: "root",
// //     password: "",
// //     database: "my_prc"
// // });
// const db = mysql.createConnection({
//     host: config.db.host,
//     user: config.db.user,
//     password: config.db.password,
//     database: config.db.database,
// });


// console.log("DB Value i want to See", db)

// db.connect((err) => {
//     if (err) {
//         console.log("Database not connected")
//         console.log(err);
//     }
//     else {
//         console.log("Database connected bhai ok")
//     }
// })

// module.exports = db;