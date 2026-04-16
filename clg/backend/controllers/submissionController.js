const Submission = require('../models/Submission');
const multer = require('multer');
const path = require('path');

// Configure file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const rollNumber = req.body.rollNumber || 'unknown';
    cb(null, `${rollNumber}_CAL_ML${path.extname(file.originalname)}`);
  }
});

// File filter for PDF only
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

// Initialize multer
const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: fileFilter
});

// Middleware for file upload
const handleFileUpload = (req, res, next) => {
  upload.single('assignmentFile')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
};

// Handle form submission
const submitAssignment = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const submission = new Submission({
      email: req.body.email,
      name: req.body.name,
      rollNumber: req.body.rollNumber,
      department: req.body.department,
      year: req.body.year,
      semester: req.body.semester,
      filePath: req.file.path
    });

    await submission.save();
    res.status(201).json({ message: 'Submission successful' });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  handleFileUpload,
  submitAssignment
};