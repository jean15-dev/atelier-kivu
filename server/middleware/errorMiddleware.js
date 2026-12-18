function errorMiddleware (err,req, res, next) {
    if(err.type === 'entity.parse.failed'){
        return res.status(400).json({ erreur : 'Corps JSON invalide'});
    }

    const status = err.status || 500;

    if (status >= 500) {
        console.error(err);
        return res.status(status).json({ erreur: 'Erreur interne du serveur' });
    }

    return res.status(status).json({ erreur: err.message });

}

module.exports = errorMiddleware;