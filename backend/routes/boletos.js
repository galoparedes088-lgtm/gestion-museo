const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  try {
    const lista = db.prepare(`
      SELECT b.*, v.nombre AS visitante_nombre, v.documento AS visitante_documento, e.nombre AS exposicion_nombre
      FROM Boletos b
      INNER JOIN Visitantes v ON b.visitante_id = v.visitante_id
      INNER JOIN Exposiciones e ON b.exposicion_id = e.exposicion_id
    `).all();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const item = db.prepare(`
      SELECT b.*, v.nombre AS visitante_nombre, v.documento AS visitante_documento, e.nombre AS exposicion_nombre
      FROM Boletos b
      INNER JOIN Visitantes v ON b.visitante_id = v.visitante_id
      INNER JOIN Exposiciones e ON b.exposicion_id = e.exposicion_id
      WHERE b.boleto_id = ?
    `).get(req.params.id);
    if (!item) return res.status(404).json({ error: 'Boleto no encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { visitante_id, exposicion_id, fecha, precio } = req.body;
    if (!visitante_id || !exposicion_id || !fecha || precio === undefined) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    const result = db.prepare(
      'INSERT INTO Boletos (visitante_id, exposicion_id, fecha, precio) VALUES (?, ?, ?, ?)'
    ).run(visitante_id, exposicion_id, fecha, precio);
    const nuevo = db.prepare('SELECT * FROM Boletos WHERE boleto_id = ?').get(result.lastInsertRowid);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { visitante_id, exposicion_id, fecha, precio } = req.body;
    const info = db.prepare(
      'UPDATE Boletos SET visitante_id = ?, exposicion_id = ?, fecha = ?, precio = ? WHERE boleto_id = ?'
    ).run(visitante_id, exposicion_id, fecha, precio, req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Boleto no encontrado' });
    const actualizado = db.prepare('SELECT * FROM Boletos WHERE boleto_id = ?').get(req.params.id);
    res.json(actualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM Boletos WHERE boleto_id = ?').run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Boleto no encontrado' });
    res.json({ mensaje: 'Boleto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
