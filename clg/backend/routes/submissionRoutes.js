const express = require('express');
const router = express.Router();
const { handleFileUpload, submitAssignment } = require('../controllers/submissionController');

// POST /api/submit
router.post('/', handleFileUpload, submitAssignment);

module.exports = router;