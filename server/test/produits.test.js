const {describe, it, before, after} = require ('node:test');
const assert = require('node:assert/strict');


const app = require('../app');
const pool = require('../db');

describe('Routes de lecture (produits et catégories)',  () =>{
    let server;
    let baseUrl;

    before( async () =>{
        await new Promise((resolve) =>{
          //  Utilise un port libre attribué par le système pour ne pas entrer en conflit avec le serveur principal
            server = app.listen(0, () =>{
                const {port} = server.address();
                baseUrl = `http://127.0.0.1:${port}`;
                resolve();
            });
        });
    });

    after(async () => {
        // Arrête d'abord le serveur HTTP, puis ferme les connexions PostgreSQL pour que npm test se termine
        await new Promise((resolve) => server.close(resolve));
        await pool.end();
    });

it ('GET /api/categories renvoie les 4 catégories triées par id', async () =>{
    const res = await fetch(`${baseUrl}/api/categories`);
    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(Array.isArray(data), true);
    assert.equal(data.length, 4);
    assert.equal(data[0].nom, 'Paniers');
});

    it('GET /api/produits renvoie les 7 produits avec leur catégorie', async () => {
        const res = await fetch(`${baseUrl}/api/produits`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.length, 7);
        assert.equal(data[0].nom, 'Grand panier tressé du Kivu');
        assert.equal(data[0].categorie_nom, 'Paniers');
    });

    it('GET /api/produits?categorie=paniers filtre sans tenir compte des majuscules', async () => {
        const res = await fetch(`${baseUrl}/api/produits?categorie=paniers`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.length, 2);
        assert.equal(data.every((p) => p.categorie_nom === 'Paniers'), true);
    });


    it('GET /api/produits?categorie=inexistante renvoie 200 et une liste vide', async () => {
        const res = await fetch(`${baseUrl}/api/produits?categorie=inexistante`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.deepEqual(data, []);
    });

    it('GET /api/produits/vedette renvoie le produit vedette', async () => {
        const res = await fetch(`${baseUrl}/api/produits/vedette`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.est_vedette, true);
        assert.equal(data.nom, 'Grand panier tressé du Kivu');
    });

    it('GET /api/produits/coups-de-coeur renvoie les 4 coups de cœur', async () => {
        const res = await fetch(`${baseUrl}/api/produits/coups-de-coeur`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.length, 4);
        assert.equal(data.every((p) => p.est_coup_de_coeur === true), true);
    });

    it('GET /api/produits/1 renvoie le détail du produit 1', async () => {
        const res = await fetch(`${baseUrl}/api/produits/1`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.id, 1);
        assert.equal(data.nom, 'Grand panier tressé du Kivu');
    });

    it('GET /api/produits/abc renvoie 400 pour un identifiant invalide', async () => {
        const res = await fetch(`${baseUrl}/api/produits/abc`);
        const data = await res.json();

        assert.equal(res.status, 400);
        assert.equal(typeof data.erreur, 'string');
    });

    it('GET /api/produits/9999 renvoie 404 pour un produit introuvable', async () => {
        const res = await fetch(`${baseUrl}/api/produits/9999`);
        const data = await res.json();

        assert.equal(res.status, 404);
        assert.equal(typeof data.erreur, 'string');
    });
});