CREATE TABLE IF NOT EXISTS cursos (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE,
    descripcio TEXT
);

CREATE TABLE IF NOT EXISTS alumnes (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    curs VARCHAR(50) NOT NULL,
    creat_a TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS alumnes_nom_curs_uq ON alumnes (nom, curs);

INSERT INTO cursos (nom, descripcio)
VALUES
    ('DAW', 'Desenvolupament d''aplicacions web'),
    ('DAM', 'Desenvolupament d''aplicacions multiplataforma'),
    ('ASIX', 'Administració de sistemes informàtics en xarxa')
ON CONFLICT (nom) DO NOTHING;

INSERT INTO alumnes (nom, curs)
VALUES
    ('Anna', 'DAW'),
    ('Pau', 'DAW'),
    ('Joan', 'DAM'),
    ('Jordi', 'DAM'),
    ('Marta', 'ASIX')
ON CONFLICT (nom, curs) DO NOTHING;

CREATE TABLE IF NOT EXISTS professors (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE,
    creat_a TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO professors (nom)
VALUES
    ('Laura Ruiz'),
    ('Jordi Vidal')
ON CONFLICT (nom) DO NOTHING;

CREATE TABLE IF NOT EXISTS moduls (
    id SERIAL PRIMARY KEY,
    curs_id INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
    codi VARCHAR(10) NOT NULL,
    nom VARCHAR(120) NOT NULL,
    descripcio TEXT,
    CONSTRAINT moduls_curs_codi_uq UNIQUE (curs_id, codi)
);

INSERT INTO moduls (curs_id, codi, nom, descripcio)
SELECT c.id, v.codi, v.nom, v.descripcio
FROM cursos c
JOIN (
    VALUES
        ('DAW', 'M01', 'Entorns de desenvolupament', 'Instal·lació i ús de l''entorn de treball'),
        ('DAW', 'M02', 'Programació orientada a objectes', 'Disseny i implementació de classes'),
        ('DAW', 'M03', 'Accés a dades', 'Consultes i persistència de dades'),
        ('DAM', 'M01', 'Entorns de desenvolupament', 'Eines i flux de treball'),
        ('DAM', 'M02', 'Programació orientada a objectes', 'Projectes multiplataforma'),
        ('ASIX', 'M01', 'Xarxes locals', 'Configuració de xarxes i serveis')
) AS v(curs_nom, codi, nom, descripcio) ON v.curs_nom = c.nom
ON CONFLICT (curs_id, codi) DO NOTHING;

CREATE TABLE IF NOT EXISTS matricules (
    alumne_id INTEGER NOT NULL REFERENCES alumnes(id) ON DELETE CASCADE,
    modul_id INTEGER NOT NULL REFERENCES moduls(id) ON DELETE CASCADE,
    matriculat_a TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (alumne_id, modul_id)
);

INSERT INTO matricules (alumne_id, modul_id)
SELECT a.id, m.id
FROM alumnes a
JOIN cursos c ON c.nom = a.curs
JOIN moduls m ON m.curs_id = c.id
ON CONFLICT (alumne_id, modul_id) DO NOTHING;

CREATE TABLE IF NOT EXISTS professors_moduls (
    professor_id INTEGER NOT NULL REFERENCES professors(id) ON DELETE CASCADE,
    modul_id INTEGER NOT NULL REFERENCES moduls(id) ON DELETE CASCADE,
    PRIMARY KEY (professor_id, modul_id)
);

INSERT INTO professors_moduls (professor_id, modul_id)
SELECT p.id, m.id
FROM professors p
CROSS JOIN moduls m
JOIN cursos c ON c.id = m.curs_id
WHERE (p.nom = 'Laura Ruiz' AND c.nom = 'DAW')
   OR (p.nom = 'Jordi Vidal' AND c.nom IN ('DAM', 'ASIX'))
ON CONFLICT (professor_id, modul_id) DO NOTHING;

CREATE TABLE IF NOT EXISTS notes (
    alumne_id INTEGER NOT NULL,
    modul_id INTEGER NOT NULL,
    professor_id INTEGER NOT NULL,
    valor NUMERIC(4,2) NOT NULL CHECK (valor >= 0 AND valor <= 10),
    comentari TEXT,
    actualitzat_a TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (alumne_id, modul_id),
    FOREIGN KEY (alumne_id, modul_id)
        REFERENCES matricules(alumne_id, modul_id) ON DELETE CASCADE,
    FOREIGN KEY (professor_id, modul_id)
        REFERENCES professors_moduls(professor_id, modul_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS usuaris (
    id SERIAL PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    rol VARCHAR(10) NOT NULL CHECK (rol IN ('alumne', 'professor')),
    alumne_id INTEGER UNIQUE REFERENCES alumnes(id) ON DELETE CASCADE,
    professor_id INTEGER UNIQUE REFERENCES professors(id) ON DELETE CASCADE,
    creat_a TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT usuaris_rol_objectiu_uq CHECK (
        (rol = 'alumne' AND alumne_id IS NOT NULL AND professor_id IS NULL)
        OR
        (rol = 'professor' AND professor_id IS NOT NULL AND alumne_id IS NULL)
    )
);

INSERT INTO usuaris (email, password_hash, rol, alumne_id, professor_id)
SELECT 'alumne@escola.test', '$2b$10$HZR6dLS43tkOpM2Xte.8eON.hD5ISmlm92DEG/SP68UCwlSzaK54y', 'alumne', a.id, NULL
FROM alumnes a
WHERE a.nom = 'Anna' AND a.curs = 'DAW'
ON CONFLICT (email) DO NOTHING;

INSERT INTO usuaris (email, password_hash, rol, alumne_id, professor_id)
SELECT 'pau@escola.test', '$2b$10$HZR6dLS43tkOpM2Xte.8eON.hD5ISmlm92DEG/SP68UCwlSzaK54y', 'alumne', a.id, NULL
FROM alumnes a
WHERE a.nom = 'Pau' AND a.curs = 'DAW'
ON CONFLICT (email) DO NOTHING;

INSERT INTO usuaris (email, password_hash, rol, alumne_id, professor_id)
SELECT 'joan@escola.test', '$2b$10$HZR6dLS43tkOpM2Xte.8eON.hD5ISmlm92DEG/SP68UCwlSzaK54y', 'alumne', a.id, NULL
FROM alumnes a
WHERE a.nom = 'Joan' AND a.curs = 'DAM'
ON CONFLICT (email) DO NOTHING;

INSERT INTO usuaris (email, password_hash, rol, alumne_id, professor_id)
SELECT 'laura@escola.test', '$2b$10$HZR6dLS43tkOpM2Xte.8eON.hD5ISmlm92DEG/SP68UCwlSzaK54y', 'professor', NULL, p.id
FROM professors p
WHERE p.nom = 'Laura Ruiz'
ON CONFLICT (email) DO NOTHING;

INSERT INTO usuaris (email, password_hash, rol, alumne_id, professor_id)
SELECT 'jordi@escola.test', '$2b$10$HZR6dLS43tkOpM2Xte.8eON.hD5ISmlm92DEG/SP68UCwlSzaK54y', 'professor', NULL, p.id
FROM professors p
WHERE p.nom = 'Jordi Vidal'
ON CONFLICT (email) DO NOTHING;

WITH notes_inicials (alumne_nom, curs_nom, modul_codi, valor, comentari) AS (
    VALUES
        ('Anna', 'DAW', 'M01', 8.50, 'Bon treball'),
        ('Anna', 'DAW', 'M02', 6.75, NULL),
        ('Pau', 'DAW', 'M01', 5.00, 'Cal millorar'),
        ('Joan', 'DAM', 'M01', 9.00, 'Molt bé'),
        ('Marta', 'ASIX', 'M01', 7.25, NULL)
)
INSERT INTO notes (alumne_id, modul_id, professor_id, valor, comentari)
SELECT a.id, m.id, pm.professor_id, n.valor, n.comentari
FROM notes_inicials n
JOIN cursos c ON c.nom = n.curs_nom
JOIN alumnes a ON a.nom = n.alumne_nom AND a.curs = c.nom
JOIN moduls m ON m.curs_id = c.id AND m.codi = n.modul_codi
JOIN (
    SELECT modul_id, MIN(professor_id) AS professor_id
    FROM professors_moduls
    GROUP BY modul_id
) pm ON pm.modul_id = m.id
ON CONFLICT (alumne_id, modul_id) DO NOTHING;
