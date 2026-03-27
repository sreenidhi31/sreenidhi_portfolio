const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(express.static("public"));

// Database connection using Railway environment variables
const db = mysql.createConnection({
    host: process.env.MYSQLHOST || "localhost",
    user: process.env.MYSQLUSER || "root",
    password: process.env.MYSQLPASSWORD || "",
    database: process.env.MYSQLDATABASE || "portfolio_db",
    port: process.env.MYSQLPORT || 3306
});

db.connect(err => {
    if (err) {
        console.error("MySQL Connection Error:", err);
        process.exit(1);
    }
    console.log("MySQL Connected");
});

// POST - Save contact message
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)";
    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error("DB Insert Error:", err);
            return res.status(500).json({ error: "Failed to save message" });
        }
        res.status(200).json({ success: true, message: "Message saved!" });
    });
});

// GET - Retrieve all messages
app.get("/messages", (req, res) => {
    db.query("SELECT * FROM messages", (err, result) => {
        if (err) {
            console.error("DB Query Error:", err);
            return res.status(500).json({ error: "Failed to fetch messages" });
        }
        res.json(result);
    });
});

// Health check route (Railway uses this)
app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
