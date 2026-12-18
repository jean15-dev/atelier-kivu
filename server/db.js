const path = require ('node:path');
const { Pool } = require('pg');

// charge toujours le fichier .env quel que soit le dossier où on lance Node
require('dotenv').config({path: path.join(__dirname, '.env'), quiet: true});

const pool = new Pool({
    host  : process.env.DB_HOST || 'localhost',
    port : Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || undefined,
    database: process.env.DB_NAME,
});

//empêche Node.js de planter si PostgreSQL coupe une connexion en attente dans le pool
pool.on('error', (err) => {
    console.error('Erreur inattendue sur une connexion PostgreSQL:', err.message);
});

module.exports = pool;
