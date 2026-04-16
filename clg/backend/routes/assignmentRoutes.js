const express = require('express');
const multer = require('multer');
const Assignment = require('../models/Assignment');
const path = require('path');

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${req.body.rollNumber}_CA1${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed!'));
    }
  }
});

// Submit assignment
router.post('/submit', upload.single('file'), async (req, res) => {
  try {
    const { email, name, rollNumber, department } = req.body;

    if (!req.file) return res.status(400).json({ error: 'File is required' });

    const assignment = new Assignment({
      email,
      name,
      rollNumber,
      department,
      fileUrl: `/uploads/${req.file.filename}`
    });

    await assignment.save();
    res.json({ message: 'Assignment submitted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
