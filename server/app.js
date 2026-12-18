const express = require('express');
const cors = require('cors');

const produitsRoutes = require('./routes/produits');
const categoriesRoutes = require('./routes/categories');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/produits', produitsRoutes);
app.use('/api/categories', categoriesRoutes);

app.use((req, res) =>{
    return res.status(404).json({ erreur: 'Route introuvable'});
});

app.use(errorMiddleware);

module.exports = app;