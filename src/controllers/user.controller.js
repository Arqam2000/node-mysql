import pool from "../../dbConfig.js"

async function signup(req, res) {
    const {username, email, password} = req.body

    if(!username || !email || !password){
        return res.status(400).json({
            success: false,
            message: "Please provide username, email, and password"
        })
    }

    const [rows] = await pool.query("SELECT email FROM users WHERE email = ?", [email])

    if (rows.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        })
    }

    await pool.query(`CREATE TABLE IF NOT EXISTS users (user_id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL UNIQUE, password VARCHAR(255) NOT NULL)`)

    const user = await pool.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [username, email, password])

    if (user[0].affectedRows === 0) {
        return res.status(500).json({
            success: false,
            message: "Failed to create user"
        })
    }

    res.status(201).json({
        success: true,
        message: "User created successfully"
    })
}

async function login(req, res) {
    const {username, email, password} = req.body

    if((!username && !email) || !password){
        return res.status(400).json({
            success: false,
            message: "Please provide username or email, and password"
        })
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE username = ? OR email = ? AND password = ?", [username, email, password])

    if (rows.length === 0) {
        return res.status(401).json({
            success: false,
            message: "Invalid username, email or password"
        })
    }

    return res.status(200).json({
        success: true,
        message: "Login successful",
        user: rows[0]
    })
}

async function getUsers(req, res) {
    const [rows] = await pool.query("SELECT * FROM users")

    if (rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No users found"
        })
    }

    res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        totalUsers: rows.length,
        data: rows
    })
}

export {
    signup,
    login,
    getUsers
}