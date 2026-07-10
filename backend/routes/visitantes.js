const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  try {
    const lista = db.prepare('SELECT * FROM Visitantes').all();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const item = db.prepare('SELECT * FROM Visitantes WHERE visitante_id = ?').get(req.params.id);
    if (!item) return res.status(404).json({ error: 'Visitante no encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { nombre, documento, email, telefono } = req.body;
    if (!nombre || !documento || !email) {
      return res.status(400).json({ error: 'Nombre, documento y email son obligatorios' });
    }
    const result = db.prepare(
      'INSERT INTO Visitantes (nombre, documento, email, telefono) VALUES (?, ?, ?, ?)'
    ).run(nombre, documento, email, telefono || '');
    const nuevo = db.prepare('SELECT * FROM Visitantes WHERE visitante_id = ?').get(result.lastInsertRowid);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { nombre, documento, email, telefono } = req.body;
    const info = db.prepare(
      'UPDATE Visitantes SET nombre = ?, documento = ?, email = ?, telefono = ? WHERE visitante_id = ?'
    ).run(nombre, documento, email, telefono || '', req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Visitante no encontrado' });
    const actualizado = db.prepare('SELECT * FROM Visitantes WHERE visitante_id = ?').get(req.params.id);
    res.json(actualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM Visitantes WHERE visitante_id = ?').run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Visitante no encontrado' });
    res.json({ mensaje: 'Visitante eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
