const express = require('express');
const router = express.Router();

// Example diagnose route
router.post('/', (req, res) => {
  const { symptoms } = req.body;
  if (!symptoms) {
    return res.status(400).json({ message: 'Symptoms are required' });
  }

  // Dummy logic for now
  res.json({
    diagnosis: 'Possible flu or infection',
    recommendation: 'Consult a doctor for further tests',
  });
});

module.exports = router;
