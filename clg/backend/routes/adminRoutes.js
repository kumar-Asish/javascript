const express = require('express');
const router = express.Router();
const adminAuth = require('../middlewares/auth');
const {
  getAllSubmissions,
  getStudentStatus,
  addStudents
} = require('../controllers/adminController');

// Protected routes
router.use(adminAuth);

router.get('/submit', getAllSubmissions);
router.get('/students/status', getStudentStatus);
router.post('/students', addStudents);

module.exports = router;