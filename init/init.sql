-- Création de la table tasks et insertion de données de test
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL
);

INSERT INTO tasks (title, description, status) VALUES
('Première tâche', 'Ceci est une tâche de test', 'à faire'),
('Deuxième tâche', 'Encore une tâche', 'en cours'),
('Troisième tâche', 'Dernière tâche de test', 'terminée');
