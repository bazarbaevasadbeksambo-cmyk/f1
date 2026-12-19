-- Схема базы данных для таблицы чемпионата Формулы-1 (PostgreSQL / SQLite совместимый синтаксис)

DROP TABLE IF EXISTS standings;
DROP TABLE IF EXISTS drivers;

CREATE TABLE drivers (
    id INTEGER PRIMARY KEY,
    driver_name VARCHAR(100) NOT NULL UNIQUE,
    team VARCHAR(100) NOT NULL,
    team_color CHAR(7) NOT NULL
);

CREATE TABLE standings (
    id INTEGER PRIMARY KEY,
    season_year INTEGER NOT NULL CHECK (season_year IN (2026, 2027)),
    position INTEGER NOT NULL CHECK (position BETWEEN 1 AND 20),
    driver_id INTEGER NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
    driver_name VARCHAR(100) NOT NULL,
    team VARCHAR(100) NOT NULL,
    team_color CHAR(7) NOT NULL,
    wins INTEGER NOT NULL DEFAULT 0 CHECK (wins >= 0),
    podiums INTEGER NOT NULL DEFAULT 0 CHECK (podiums >= 0),
    points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
    UNIQUE (season_year, driver_id)
);

-- Справочник пилотов (20 человек)
INSERT INTO drivers (id, driver_name, team, team_color) VALUES
(1,  'Kimi Antonelli',    'Mercedes',        '#27F4D2'),
(2,  'Max Verstappen',    'Red Bull Racing', '#3671C6'),
(3,  'George Russell',    'Mercedes',        '#27F4D2'),
(4,  'Lando Norris',      'McLaren',         '#FF8000'),
(5,  'Lewis Hamilton',    'Ferrari',         '#E80020'),
(6,  'Charles Leclerc',   'Ferrari',         '#E80020'),
(7,  'Oscar Piastri',     'McLaren',         '#FF8000'),
(8,  'Isack Hadjar',      'Red Bull Racing', '#3671C6'),
(9,  'Liam Lawson',       'Racing Bulls',    '#6692FF'),
(10, 'Pierre Gasly',      'Alpine',          '#0093CC'),
(11, 'Arvid Lindblad',    'Racing Bulls',    '#6692FF'),
(12, 'Franco Colapinto',  'Alpine',          '#0093CC'),
(13, 'Oliver Bearman',    'Haas F1 Team',    '#B6BABD'),
(14, 'Gabriel Bortoleto', 'Audi',            '#F50537'),
(15, 'Nico Hülkenberg',   'Audi',            '#F50537'),
(16, 'Carlos Sainz',      'Williams',        '#64C4FF'),
(17, 'Esteban Ocon',      'Haas F1 Team',    '#B6BABD'),
(18, 'Fernando Alonso',   'Aston Martin',    '#229971'),
(19, 'Alexander Albon',   'Williams',        '#64C4FF'),
(20, 'Yuki Tsunoda',      'Racing Bulls',    '#6692FF');

-- Итоги сезона 2026 (23 Гран-при)
INSERT INTO standings (id, season_year, position, driver_id, driver_name, team, team_color, wins, podiums, points) VALUES
(1,  2026,  1,  1, 'Kimi Antonelli',    'Mercedes',        '#27F4D2', 10, 18, 442),
(2,  2026,  2,  2, 'Max Verstappen',    'Red Bull Racing', '#3671C6',  5, 14, 341),
(3,  2026,  3,  3, 'George Russell',    'Mercedes',        '#27F4D2',  3,  9, 294),
(4,  2026,  4,  4, 'Lando Norris',      'McLaren',         '#FF8000',  3,  7, 284),
(5,  2026,  5,  5, 'Lewis Hamilton',    'Ferrari',         '#E80020',  1,  7, 283),
(6,  2026,  6,  6, 'Charles Leclerc',   'Ferrari',         '#E80020',  1,  6, 262),
(7,  2026,  7,  7, 'Oscar Piastri',     'McLaren',         '#FF8000',  0,  5, 200),
(8,  2026,  8,  8, 'Isack Hadjar',      'Red Bull Racing', '#3671C6',  0,  3, 130),
(9,  2026,  9,  9, 'Liam Lawson',       'Racing Bulls',    '#6692FF',  0,  0,  91),
(10, 2026, 10, 10, 'Pierre Gasly',      'Alpine',          '#0093CC',  0,  0,  54),
(11, 2026, 11, 11, 'Arvid Lindblad',    'Racing Bulls',    '#6692FF',  0,  0,  38),
(12, 2026, 12, 12, 'Franco Colapinto',  'Alpine',          '#0093CC',  0,  0,  35),
(13, 2026, 13, 13, 'Oliver Bearman',    'Haas F1 Team',    '#B6BABD',  0,  0,  24),
(14, 2026, 14, 14, 'Gabriel Bortoleto', 'Audi',            '#F50537',  0,  0,  15),
(15, 2026, 15, 15, 'Nico Hülkenberg',   'Audi',            '#F50537',  0,  0,  14),
(16, 2026, 16, 16, 'Carlos Sainz',      'Williams',        '#64C4FF',  0,  0,  11),
(17, 2026, 17, 17, 'Esteban Ocon',      'Haas F1 Team',    '#B6BABD',  0,  0,   7),
(18, 2026, 18, 18, 'Fernando Alonso',   'Aston Martin',    '#229971',  0,  0,   7),
(19, 2026, 19, 19, 'Alexander Albon',   'Williams',        '#64C4FF',  0,  0,   5),
(20, 2026, 20, 20, 'Yuki Tsunoda',      'Racing Bulls',    '#6692FF',  0,  0,   1);

-- Стартовая таблица сезона 2027 (все значения обнулены)
INSERT INTO standings (id, season_year, position, driver_id, driver_name, team, team_color, wins, podiums, points) VALUES
(21, 2027,  1,  1, 'Kimi Antonelli',    'Mercedes',        '#27F4D2', 0, 0, 0),
(22, 2027,  2,  2, 'Max Verstappen',    'Red Bull Racing', '#3671C6', 0, 0, 0),
(23, 2027,  3,  3, 'George Russell',    'Mercedes',        '#27F4D2', 0, 0, 0),
(24, 2027,  4,  4, 'Lando Norris',      'McLaren',         '#FF8000', 0, 0, 0),
(25, 2027,  5,  5, 'Lewis Hamilton',    'Ferrari',         '#E80020', 0, 0, 0),
(26, 2027,  6,  6, 'Charles Leclerc',   'Ferrari',         '#E80020', 0, 0, 0),
(27, 2027,  7,  7, 'Oscar Piastri',     'McLaren',         '#FF8000', 0, 0, 0),
(28, 2027,  8,  8, 'Isack Hadjar',      'Red Bull Racing', '#3671C6', 0, 0, 0),
(29, 2027,  9,  9, 'Liam Lawson',       'Racing Bulls',    '#6692FF', 0, 0, 0),
(30, 2027, 10, 10, 'Pierre Gasly',      'Alpine',          '#0093CC', 0, 0, 0),
(31, 2027, 11, 11, 'Arvid Lindblad',    'Racing Bulls',    '#6692FF', 0, 0, 0),
(32, 2027, 12, 12, 'Franco Colapinto',  'Alpine',          '#0093CC', 0, 0, 0),
(33, 2027, 13, 13, 'Oliver Bearman',    'Haas F1 Team',    '#B6BABD', 0, 0, 0),
(34, 2027, 14, 14, 'Gabriel Bortoleto', 'Audi',            '#F50537', 0, 0, 0),
(35, 2027, 15, 15, 'Nico Hülkenberg',   'Audi',            '#F50537', 0, 0, 0),
(36, 2027, 16, 16, 'Carlos Sainz',      'Williams',        '#64C4FF', 0, 0, 0),
(37, 2027, 17, 17, 'Esteban Ocon',      'Haas F1 Team',    '#B6BABD', 0, 0, 0),
(38, 2027, 18, 18, 'Fernando Alonso',   'Aston Martin',    '#229971', 0, 0, 0),
(39, 2027, 19, 19, 'Alexander Albon',   'Williams',        '#64C4FF', 0, 0, 0),
(40, 2027, 20, 20, 'Yuki Tsunoda',      'Racing Bulls',    '#6692FF', 0, 0, 0);
