// File: app.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = process.env.PORT || 3000;
// Activity 7: MySQL Connection Configuration
const db = mysql.createConnection({
 host: process.env.DB_HOST || 'localhost',
 user: process.env.DB_USER || 'root',
 password: process.env.DB_PASSWORD || 'your_mysql_password',
 database: process.env.DB_NAME || 'cart_db'
});
db.connect((err) => {
 if (err) {
 console.error('MySQL Connection Error:', err.message);
 process.exit(1);
 }
 console.log(`Connected to database: ${process.env.DB_NAME || 'cart_db'}`);
});
// Activity 9: GET Endpoints for Products, Users, and Orders
app.get('/products', (req, res) => {
 db.query('SELECT * FROM products', (err, results) => {
 if (err) return res.status(500).json({ error: err.message });
 res.json(results);
 });
});
app.get('/users', (req, res) => {
 db.query('SELECT * FROM users', (err, results) => {
 if (err) return res.status(500).json({ error: err.message });
 res.json(results);
 });
});
app.get('/orders', (req, res) => {
 const sql = `
 SELECT o.order_id, u.name AS customer_name, p.name AS product_name,
 o.quantity, (o.quantity * p.price) AS total_price, o.order_date
 FROM orders o
 JOIN users u ON o.user_id = u.user_id
 JOIN products p ON o.product_id = p.product_id
 `;
 db.query(sql, (err, results) => {
 if (err) return res.status(500).json({ error: err.message });
 res.json(results);
 });
});
// Activity 10: Start Express Application
app.listen(PORT, () => {
console.log(`Cart.com API server running on http://localhost:${PORT}`);
});
