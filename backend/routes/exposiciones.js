const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  try {
    const lista = db.prepare('SELECT * FROM Exposiciones').all();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const item = db.prepare('SELECT * FROM Exposiciones WHERE exposicion_id = ?').get(req.params.id);
    if (!item) return res.status(404).json({ error: 'Exposición no encontrada' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { nombre, fecha_inicio, fecha_fin, sala } = req.body;
    if (!nombre || !fecha_inicio || !fecha_fin || !sala) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    const result = db.prepare(
      'INSERT INTO Exposiciones (nombre, fecha_inicio, fecha_fin, sala) VALUES (?, ?, ?, ?)'
    ).run(nombre, fecha_inicio, fecha_fin, sala);
    const nuevo = db.prepare('SELECT * FROM Exposiciones WHERE exposicion_id = ?').get(result.lastInsertRowid);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { nombre, fecha_inicio, fecha_fin, sala } = req.body;
    const info = db.prepare(
      'UPDATE Exposiciones SET nombre = ?, fecha_inicio = ?, fecha_fin = ?, sala = ? WHERE exposicion_id = ?'
    ).run(nombre, fecha_inicio, fecha_fin, sala, req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Exposición no encontrada' });
    const actualizado = db.prepare('SELECT * FROM Exposiciones WHERE exposicion_id = ?').get(req.params.id);
    res.json(actualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM Exposiciones WHERE exposicion_id = ?').run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Exposición no encontrada' });
    res.json({ mensaje: 'Exposición eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
