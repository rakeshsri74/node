const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all users
router.get('/', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// GET a user by ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM users WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results[0]);
  });
});

// POST – Create a new user
router.post('/', (req, res) => {
  const { name, email, phone } = req.body;
  db.query('INSERT INTO users (name, email, phone) VALUES (?, ?, ?)', [name, email, phone], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId, name, email, phone });
  });
});

// PUT – Update a user
router.put('/:id', (req, res) => {
  const { name, email, phone } = req.body;
  db.query('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [name, email, phone, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User updated.');
  });
});

// DELETE – Delete a user
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User deleted.');
  });
});

module.exports = router;