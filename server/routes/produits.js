const express = require('express');
const pool = require('../db');

const router = express.Router();

const BASE_SELECT = `SELECT p.*, c.nom AS categorie_nom FROM produits p JOIN categories c ON p.categorie_id = c.id`;


router.get('/', async (req, res) => {
    const categorie = typeof req.query.categorie === 'string' ? req.query.categorie.trim() : '';

    if (categorie){
        const {rows} = await pool.query(
            `${BASE_SELECT} WHERE LOWER(c.nom) = LOWER($1) ORDER BY p.id ASC`, [categorie]
        );
        return res.json(rows);
    }

    const {rows} = await pool.query(`${BASE_SELECT} ORDER BY p.id ASC`);
    res.json(rows);
});


router.get('/vedette', async (req, res) => {
    const {rows} = await pool.query(
        `${BASE_SELECT} WHERE p.est_vedette = TRUE ORDER BY p.id ASC LIMIT 1`
    );
    if(rows.length === 0){
        return res.status(404).json({ erreur : 'Aucun produit vedette'});
    }
    res.json(rows[0]);
});


router.get('/coups-de-coeur', async (req, res) => {
    const {rows} = await pool.query(
        `${BASE_SELECT} WHERE p.est_coup_de_coeur = TRUE ORDER BY p.id ASC`
    );
    res.json(rows);
});


router.get('/:id', async (req, res) => {
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id < 1 || id > 2147483647){
        return res.status(400).json({ erreur : 'Identifiant de produit invalide'});
    }
    const {rows} = await pool.query(`${BASE_SELECT} WHERE p.id = $1`, [id]);
    if (rows.length === 0){
        return res.status(404).json({ erreur : 'Produit introuvable'});
    }
    res.json(rows[0]);
});

module.exports = router;
