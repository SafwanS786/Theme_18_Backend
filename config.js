const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    mongoURI: process.env.MONGO_URI,
    port: process.env.PORT || 3003
}




// module.exports = {
//     db: {
//         host: process.env.DB_HOST || 'localhost',
//         user: process.env.DB_USER || 'root',
//         password: process.env.DB_PASSWORD || '',
//         database: process.env.DB_NAME || 'my_prc'
//     },
//     port: process.env.PORT || 3003
// };