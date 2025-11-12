const express = require('express');
const router = express.Router();
const db = require('../models/db');

// ✅ Get doctor by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT id, first_name, last_name, specialization, hospital_name, hospital_city
    FROM doctors
    WHERE id = $1
  `;

  try {
    const { rows } = await db.query(sql, [id]);
    if (!rows.length) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('❌ Database error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
