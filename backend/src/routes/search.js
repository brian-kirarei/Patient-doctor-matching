const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET /search?q=&specialty=&city=&limit=
router.get('/', async (req, res) => {
  const { q, specialty, city, limit = 20 } = req.query;
  try {
    const params = [];
    const where = [];
    let idx = 1;

    if (q) {
      where.push(`(d.first_name || ' ' || d.last_name) ILIKE $${idx++}`);
      params.push(`%${q}%`);
    }
    if (specialty) {
      where.push(`$${idx} = ANY(d.specialties)`);
      params.push(specialty);
      idx++;
    }
    if (city) {
      where.push(`h.city ILIKE $${idx++}`);
      params.push(`%${city}%`);
    }

    const whereSQL = where.length ? 'WHERE ' + where.join(' AND ') : '';
    const sql = `SELECT d.*, h.name as hospital_name, h.city as hospital_city FROM doctors d LEFT JOIN hospitals h ON d.primary_hospital_id = h.id ${whereSQL} LIMIT $${idx}`;
    params.push(limit);

    const { rows } = await db.query(sql, params);
    res.json({ results: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  }
});

module.exports = router;
