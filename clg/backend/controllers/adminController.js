const Submission = require('../models/Submission');
const Student = require('../models/Student');

const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submissionDate: -1 });
    res.json(submissions);
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getStudentStatus = async (req, res) => {
  try {
    const [students, submissions] = await Promise.all([
      Student.find(),
      Submission.find()
    ]);

    const submittedRollNumbers = submissions.map(s => s.rollNumber);

    const studentStatus = students.map(student => ({
      rollNumber: student.rollNumber,
      name: student.name,
      department: student.department,
      year: student.year,
      semester: student.semester,
      submitted: submittedRollNumbers.includes(student.rollNumber),
      submissionDate: submissions.find(s => s.rollNumber === student.rollNumber)?.submissionDate
    }));

    res.json(studentStatus);
  } catch (error) {
    console.error('Error fetching student status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const addStudents = async (req, res) => {
  try {
    const students = req.body;
    
    // Validate input
    if (!Array.isArray(students)) {
      return res.status(400).json({ error: 'Expected an array of students' });
    }

    const result = await Student.insertMany(students, { ordered: false });
    res.status(201).json({ message: 'Students added successfully', count: result.length });
  } catch (error) {
    console.error('Error adding students:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Some students already exist' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllSubmissions,
  getStudentStatus,
  addStudents
};