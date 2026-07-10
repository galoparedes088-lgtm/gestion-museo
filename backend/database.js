// ============================================
// database.js - Conexión y configuración de SQLite
// Sistema de Gestión de Museo
// ============================================

const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'museo.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Creación de tablas
db.exec(`
  CREATE TABLE IF NOT EXISTS Exposiciones (
    exposicion_id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    fecha_inicio TEXT NOT NULL,
    fecha_fin TEXT NOT NULL,
    sala TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS Obras (
    obra_id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL,
    anio INTEGER NOT NULL,
    exposicion_id INTEGER NOT NULL,
    FOREIGN KEY (exposicion_id) REFERENCES Exposiciones(exposicion_id)
  );

  CREATE TABLE IF NOT EXISTS Visitantes (
    visitante_id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    documento TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,
    telefono TEXT
  );

  CREATE TABLE IF NOT EXISTS Boletos (
    boleto_id INTEGER PRIMARY KEY AUTOINCREMENT,
    visitante_id INTEGER NOT NULL,
    exposicion_id INTEGER NOT NULL,
    fecha TEXT NOT NULL,
    precio REAL NOT NULL,
    FOREIGN KEY (visitante_id) REFERENCES Visitantes(visitante_id),
    FOREIGN KEY (exposicion_id) REFERENCES Exposiciones(exposicion_id)
  );
`);

// Datos iniciales de ejemplo
const countExp = db.prepare('SELECT COUNT(*) as count FROM Exposiciones').get();

if (countExp.count === 0) {
  console.log('Insertando datos iniciales de ejemplo en la base de datos...');

  // Exposiciones
  const insertExp = db.prepare('INSERT INTO Exposiciones (nombre, fecha_inicio, fecha_fin, sala) VALUES (?, ?, ?, ?)');
  insertExp.run('Impresionismo Europeo', '2026-06-01', '2026-09-30', 'Sala Principal A');
  insertExp.run('Arte Contemporaneo Latinoamericano', '2026-07-01', '2026-11-15', 'Sala 2B');
  insertExp.run('Escultura Precolombina', '2026-05-15', '2026-08-31', 'Sala Historica 1');

  // Obras
  const insertObra = db.prepare('INSERT INTO Obras (titulo, artista, anio, exposicion_id) VALUES (?, ?, ?, ?)');
  insertObra.run('Nenufares al Atardecer', 'Claude Monet', 1919, 1);
  insertObra.run('Noche Estrellada sobre el Rodano', 'Vincent van Gogh', 1888, 1);
  insertObra.run('Mural de la Resistencia', 'Oswaldo Guayasamin', 1975, 2);
  insertObra.run('Vasija Ceremonial Maya', 'Anonimo', 700, 3);

  // Visitantes
  const insertVis = db.prepare('INSERT INTO Visitantes (nombre, documento, email, telefono) VALUES (?, ?, ?, ?)');
  insertVis.run('Roberto Mendez', '11223344', 'roberto.mendez@email.com', '5512345678');
  insertVis.run('Laura Salazar', '88776655', 'laura.salazar@email.com', '5587654321');
  insertVis.run('Diego Fernandez', '44556677', 'diego.fernandez@email.com', '5544332211');

  // Boletos
  const insertBol = db.prepare('INSERT INTO Boletos (visitante_id, exposicion_id, fecha, precio) VALUES (?, ?, ?, ?)');
  insertBol.run(1, 1, '2026-07-10', 80.00);
  insertBol.run(2, 2, '2026-07-10', 60.00);
  insertBol.run(3, 1, '2026-07-11', 80.00);

  console.log('Datos iniciales insertados correctamente.');
}

module.exports = db;
