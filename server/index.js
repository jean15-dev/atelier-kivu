const path = require('node:path');

require('dotenv').config({path: path.join(__dirname,'.env'), quiet: true});

const app = require('./app');

const PORT = Number(process.env.PORT) || 3589;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});