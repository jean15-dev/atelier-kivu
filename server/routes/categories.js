const express = require('express');
const pool = require('../db');


const router = express.Router();

router.get('/', async(req, res) => {
    const {rows} = await pool.query(
        'SELECT id, nom FROM categories ORDER BY id ASC',
    );
    res.json(rows);
});

module.exports = router;

