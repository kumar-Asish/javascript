const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  email: { type: String, required: true },
  name: { type: String, required: true },
  rollNumber: { type: String, required: true }, // removed unique to allow resubmissions
  department: { type: String, required: true },
  year: { type: String, required: true },
  semester: { type: String, required: true },
  filePath: { type: String, required: true },
  submissionDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
