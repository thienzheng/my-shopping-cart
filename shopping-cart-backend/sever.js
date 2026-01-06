const express = require('express');
const MySQL = require('MySQL2');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const db = MySQL.createConnection({
host: 'localhost',
user: 'root',
password: '1234512345',
database: 'shopping_cart2'
});
db.connect((err) => {
if (err) throw err;
console.log('Connected to MySQL');
});
app.get('/api/cart', (req, res) => {
db.query('SELECT * FROM cart_items', (err, results) => {
if (err) throw err;
res.json(results);
});
});
app.post('/api/cart', (req, res) => {
const { name, price, quantity } = req.body;
const query = 'INSERT INTO cart_items (name, price, quantity) VALUES (?, ?, ?)';
db.query(query, [name, price, quantity], (err, result) => {
if (err) throw err;
res.json({
id: result.insertId,
name,
price,
quantity
});
});
});
app.listen(5000, () => {
console.log('Server is running on port 5000');
});