-- Supprime les tables existantes avant de les recréer
DROP TABLE IF EXISTS
    lignes_commande,
    commandes,
    clients,
    produits,
    categories,
    messages_contact,
    abonnes
CASCADE ;

CREATE TABLE categories(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nom TEXT NOT NULL UNIQUE
);

CREATE TABLE produits(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nom TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    prix NUMERIC(10,2) NOT NULL CONSTRAINT chk_produits_prix_positif CHECK (prix >= 0),
    image_url TEXT NOT NULL,
    stock INT NOT NULL DEFAULT 0 CONSTRAINT chk_produits_stock_positif CHECK (stock >=0),
    est_vedette BOOLEAN NOT NULL DEFAULT FALSE,
    est_coup_de_coeur BOOLEAN NOT NULL DEFAULT FALSE,
    categorie_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_produits_categorie_id ON produits (categorie_id);


CREATE TABLE clients (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nom TEXT NOT NULL,
    email TEXT NOT NULL,
    telephone TEXT NOT NULL DEFAULT ''
);

CREATE TABLE commandes (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    client_id int NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
    total NUMERIC(10,2) NOT NULL CONSTRAINT chk_commandes_total_positif CHECK (total >=0),
    statut TEXT NOT NULL DEFAULT 'en attente',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE lignes_commande (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    commande_id INT NOT NULL REFERENCES commandes(id) ON DELETE CASCADE,
    produit_id INT NOT NULL REFERENCES produits(id) ON DELETE RESTRICT,
    quantite INT NOT NULL CONSTRAINT chk_lignes_commande_quantite_positive CHECK (quantite > 0),
    prix_unitaire NUMERIC(10,2) NOT NULL CONSTRAINT chk_lignes_commande_prix_positif CHECK (prix_unitaire >= 0),
    CONSTRAINT uq_lignes_commande_commande_produit UNIQUE (commande_id, produit_id)
);


CREATE TABLE messages_contact(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nom TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE abonnes(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_commandes_client_id ON commandes(client_id);
CREATE INDEX idx_lignes_commande_commande_id ON lignes_commande(commande_id);
CREATE INDEX idx_lignes_commande_produit_id ON lignes_commande(produit_id);



INSERT INTO categories (nom) VALUES
        ('Paniers'),
        ('Bijoux'),
        ('Tissus'),
        ('Objets');


INSERT INTO produits(nom, description, prix, image_url, stock, est_vedette, est_coup_de_coeur, categorie_id) VALUES
                    ('Grand panier tressé du Kivu', 'Panier artisanal en fibres naturelles tressé à la main.', 45.00, 'images/panier-kivu.svg', 8, TRUE, TRUE, 1),
                    ('Corbeille murale soleil', 'Corbeille décorative aux motifs géométriques traditionnels.', 28.50, 'images/corbeille-soleil.svg', 12, FALSE, TRUE, 1),
                    ('Collier perles de lave', 'Collier fait main en perles de pierre volcanique et laiton.', 34.00, 'images/collier-lave.svg', 6, FALSE, TRUE, 2),
                    ('Bracelet cuivre martelé', 'Bracelet ouvert en cuivre recyclé, martelé à l''atelier.', 22.00, 'images/bracelet-cuivre.svg', 15, FALSE, FALSE, 2),
                    ('Étole tissée indigo', 'Tissu en coton teint à l''indigo naturel, bordures frangées.', 52.00, 'images/etole-indigo.svg', 5, FALSE, TRUE, 3),
                    ('Vase en terre cuite fumée', 'Pièce unique façonnée au tour et cuite au feu de bois.', 38.00, 'images/vase-terre.svg', 4, FALSE, FALSE, 4),
                    ('Masque mural en bois sculpté', 'Sculpture artisanale en bois local, série limitée.', 65.00, 'images/masque-bois.svg', 0, FALSE, FALSE, 4);



INSERT INTO abonnes (email) VALUES
    ('amina@exemple.com');