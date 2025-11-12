import express from "express";
const router = express.Router();

// Sample data — in a real system this can come from a database
const doctorDatabase = [
  {
    keywords: ["fever", "cough", "flu", "cold"],
    condition: "Common Cold / Flu",
    doctor: "Dr. Mercy Kamau (General Physician)",
    hospital: "Taita Taveta County Referral Hospital",
  },
  {
    keywords: ["chest pain", "shortness of breath", "heart"],
    condition: "Possible Heart Condition",
    doctor: "Dr. Brian Kiptoo (Cardiologist)",
    hospital: "Nairobi Heart Institute",
  },
  {
    keywords: ["headache", "migraine", "dizziness"],
    condition: "Migraine or Tension Headache",
    doctor: "Dr. Aisha Mwangi (Neurologist)",
    hospital: "Coast General Hospital",
  },
  {
    keywords: ["rash", "itching", "allergy"],
    condition: "Skin Allergy / Infection",
    doctor: "Dr. Peter Odhiambo (Dermatologist)",
    hospital: "Taveta Sub-county Hospital",
  },
  {
    keywords: ["stomach", "vomit", "diarrhea"],
    condition: "Gastrointestinal Infection",
    doctor: "Dr. Alice Wambua (Gastroenterologist)",
    hospital: "Voi Health Centre",
  },
];

// API route — /api/diagnose
router.post("/", (req, res) => {
  const { condition } = req.body;

  if (!condition || condition.trim() === "") {
    return res.status(400).json({ error: "Please describe your symptoms." });
  }

  const userInput = condition.toLowerCase();

  // Find a doctor based on matching keywords
  const match = doctorDatabase.find((entry) =>
    entry.keywords.some((word) => userInput.includes(word))
  );

  if (match) {
    return res.json({
      condition: match.condition,
      doctor: match.doctor,
      hospital: match.hospital,
    });
  }

  // Default fallback if no keyword matches
  return res.json({
    condition: "Unclear – requires specialist consultation.",
    doctor: "Dr. Jane Njoroge (General Practitioner)",
    hospital: "Mobile Health Outreach Program – serving marginalized areas",
  });
});

export default router;
