require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("MySQL connection failed:", err.message);
    return;
  }

  console.log("MySQL Connected Successfully!");
});

// Test API
app.get("/", (req, res) => {
  res.send("Banking Fraud Detection Backend is Running!");
});

// Get transactions
app.get("/transactions", (req, res) => {
  const sql = "SELECT * FROM Transactions";

  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).send(err.message);
      return;
    }

    res.json(results);
  });
});

// Get fraud alerts from MySQL
app.get("/fraud-alerts", (req, res) => {
  const sql = `
        SELECT
            f.alert_id,
            f.transaction_id,
            t.account_id,
            t.amount,
            t.transaction_type,
            f.risk_level,
            f.alert_message,
            f.alert_status
        FROM Fraud_Alerts f
        JOIN Transactions t
        ON f.transaction_id = t.transaction_id
        ORDER BY f.alert_id DESC
    `;

  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).send(err.message);
      return;
    }

    res.json(results);
  });
});

// Get customer details from MySQL
app.get("/customers", (req, res) => {
  const sql = `
        SELECT
            customer_id,
            customer_name,
            email,
            phone,
            city,
            registration_date
        FROM Customers
        ORDER BY customer_id
    `;

  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).send(err.message);
      return;
    }

    res.json(results);
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
