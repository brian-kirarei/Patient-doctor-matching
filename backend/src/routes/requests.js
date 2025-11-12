const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { v4: uuidv4 } = require('uuid');

router.post('/', async (req, res) => {
  const { patient, doctor_id, hospital_id, requested_datetime, notes } = req.body;
  if (!patient || !doctor_id) return res.status(400).json({ error: 'missing fields' });
  try {
    const patientId = uuidv4();
    await db.query(`INSERT INTO patients (id,name,email,phone) VALUES ($1,$2,$3,$4)`, [patientId, patient.name || null, patient.email || null, patient.phone || null]);

    const requestId = uuidv4();
    await db.query(`INSERT INTO requests (id,patient_id,doctor_id,hospital_id,requested_datetime,notes) VALUES ($1,$2,$3,$4,$5,$6)`, [requestId, patientId, doctor_id, hospital_id || null, requested_datetime || null, notes || null]);

    // TODO: enqueue email notification
    res.status(201).json({ id: requestId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'could not create request' });
  }
});

module.exports = router;
