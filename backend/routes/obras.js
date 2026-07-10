const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  try {
    const lista = db.prepare(`
      SELECT o.*, e.nombre AS exposicion_nombre
      FROM Obras o
      INNER JOIN Exposiciones e ON o.exposicion_id = e.exposicion_id
    `).all();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const item = db.prepare(`
      SELECT o.*, e.nombre AS exposicion_nombre
      FROM Obras o
      INNER JOIN Exposiciones e ON o.exposicion_id = e.exposicion_id
      WHERE o.obra_id = ?
    `).get(req.params.id);
    if (!item) return res.status(404).json({ error: 'Obra no encontrada' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { titulo, artista, anio, exposicion_id } = req.body;
    if (!titulo || !artista || !anio || !exposicion_id) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    const result = db.prepare(
      'INSERT INTO Obras (titulo, artista, anio, exposicion_id) VALUES (?, ?, ?, ?)'
    ).run(titulo, artista, anio, exposicion_id);
    const nueva = db.prepare('SELECT * FROM Obras WHERE obra_id = ?').get(result.lastInsertRowid);
    res.status(201).json(nueva);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { titulo, artista, anio, exposicion_id } = req.body;
    const info = db.prepare(
      'UPDATE Obras SET titulo = ?, artista = ?, anio = ?, exposicion_id = ? WHERE obra_id = ?'
    ).run(titulo, artista, anio, exposicion_id, req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Obra no encontrada' });
    const actualizada = db.prepare('SELECT * FROM Obras WHERE obra_id = ?').get(req.params.id);
    res.json(actualizada);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM Obras WHERE obra_id = ?').run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Obra no encontrada' });
    res.json({ mensaje: 'Obra eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
