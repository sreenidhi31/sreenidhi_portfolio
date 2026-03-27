const mysql = require("mysql2");

const db = mysql.createConnection({
    host: process.env.MYSQLHOST || "localhost",
    user: process.env.MYSQLUSER || "root",
    password: process.env.MYSQLPASSWORD || "",
    port: process.env.MYSQLPORT || 3306
});

db.connect(err => {
    if (err) throw err;
    console.log("Connected");

    db.query("CREATE DATABASE IF NOT EXISTS portfolio_db", (err) => {
        if (err) throw err;
        console.log("Database created");

        db.query("USE portfolio_db", (err) => {
            if (err) throw err;

            const sql = `
            CREATE TABLE IF NOT EXISTS messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100),
                email VARCHAR(100),
                message TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`;

            db.query(sql, (err) => {
                if (err) throw err;
                console.log("Table created");
                process.exit();
            });
        });
    });
});
