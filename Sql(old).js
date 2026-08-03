router.post("/register", async (req, res) => {

    const { name, email, password } = req.body;


    if (!name || !email || !password) {
        return res.status(400).json({ message: "All Fields Are Required" })
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO admin (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ message: "Email is Already Taken" });
                }
                return res.status(500).json({ message: "Database error" });
            }

            res.json({ message: "Admin successfully created!" });
        });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
})


router.post("/login", (req, res) => {
    const { email, password } = req.body


    if (!email || !password) {
        return res.status(400).json({ message: "Email or Password Invalid" })
    }


    const sql = "SELECT * FROM admin WHERE email = ?"


    db.query(sql, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error" });
        }
        if (result.length === 0) {
            return res.status(401).json({ message: "Email or password is Invalid" });
        }

        const admin = result[0];

        // Password match karo
        const isPasswordMatch = await bcrypt.compare(password, admin.password);

        if (!isPasswordMatch) {
            return res.status(401).json({ message: "Email or password is Invalid" });
        }


        const token = jwt.sign(
            { id: admin.id, email: admin.email, name: admin.name },
            process.env.JWT_SECRET,
            { expiresIn: "24h" } // 24 ghante ke liye valid
        );

        res.json({
            message: "Login successful!",
            token: token,
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        });

    })
})


router.get("/login", (req, res) => {
    const admindata = "SELECT * FROM admin"
    db.query(admindata, (err, result) => {
        if (err) {
            console.log("Error", err)
            return res.status(500).json({
                message: "Database error",
                error: err
            })
        } else {
            res.json({
                message: "Fetch Successfully",
                data: result
            })
        }
    })
})