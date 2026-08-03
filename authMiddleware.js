const jwt = require("jsonwebtoken")


const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"]
    if (!token) {
        return res.status(401).json({ message: "No token, access denied" });
    }

    try {
        // Remove "Bearer " from token string
        const cleanToken = token.split(" ")[1];

        // Verify the token
        const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);

        // Save user info to request
        req.user = decoded;

        next(); // Go to next function
    } catch (err) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

module.exports = { verifyToken }