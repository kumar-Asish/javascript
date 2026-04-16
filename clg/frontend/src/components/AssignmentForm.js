import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AssignmentForm.css';

const AssignmentForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    rollNumber: '',
    department: 'CSE (AI & ML)',
    year: '3',
    semester: 'V',
    assignmentFile: null
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type !== 'application/pdf') {
      setErrors(prev => ({ ...prev, assignmentFile: 'Only PDF files are allowed' }));
      return;
    }
    if (file && file.size > 10 * 1024 * 1024) { // 10MB limit
      setErrors(prev => ({ ...prev, assignmentFile: 'File size must be less than 10MB' }));
      return;
    }
    setFormData(prev => ({
      ...prev,
      assignmentFile: file
    }));
    setErrors(prev => ({ ...prev, assignmentFile: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!formData.name) newErrors.name = 'Name is required';
    else if (!/^[A-Z\s]+$/.test(formData.name)) newErrors.name = 'Name must be in capital letters';
    
    if (!formData.rollNumber) newErrors.rollNumber = 'Roll number is required';
    else if (!/^\d{11}$/.test(formData.rollNumber)) newErrors.rollNumber = 'Invalid roll number format';
    
    if (!formData.assignmentFile) newErrors.assignmentFile = 'PDF file is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const formPayload = new FormData();
      formPayload.append('email', formData.email);
      formPayload.append('name', formData.name.toUpperCase());
      formPayload.append('rollNumber', formData.rollNumber);
      formPayload.append('department', formData.department);
      formPayload.append('year', formData.year);
      formPayload.append('semester', formData.semester);
      formPayload.append('assignmentFile', formData.assignmentFile);

      const response = await axios.post('http://localhost:3000/api/submit', formPayload, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.status === 201) {
        navigate('/success', { state: { submission: response.data.submission } });
      }
    } catch (error) {
      console.error('Submission error:', error);
      setServerError(
        error.response?.data?.error || 
        error.message || 
        'Submission failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="assignment-form-container">
      <div className="form-header">
        <h1>Machine Learning Assignment (CA-I)</h1>
        <p className="department">Department of Computer Science & Engineering (CSE)</p>
        <p className="submission-date">Submission Date: August 14th, 2025</p>
        <p className="contact">Contact us at (+91) MR: 9434678869 (GB-C)</p>
      </div>

      {serverError && <div className="server-error">{serverError}</div>}

      <form onSubmit={handleSubmit} className="assignment-form" noValidate>
        {/* Email Field */}
        <div className={`form-group ${errors.email ? 'error' : ''}`}>
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        {/* Name Field */}
        <div className={`form-group ${errors.name ? 'error' : ''}`}>
          <label htmlFor="name">Name (in Capital Letters) *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        {/* Roll Number Field */}
        <div className={`form-group ${errors.rollNumber ? 'error' : ''}`}>
          <label htmlFor="rollNumber">University Roll Number (e.g. 11930822001) *</label>
          <input
            type="text"
            id="rollNumber"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
          {errors.rollNumber && <span className="error-message">{errors.rollNumber}</span>}
        </div>

        {/* Department/Year/Semester (read-only) */}
        <div className="form-group">
          <label>Department/Year/Semester *</label>
          <div className="read-only-field">
            {formData.department} / {formData.year} / {formData.semester}
          </div>
        </div>

        {/* File Upload */}
        <div className={`form-group ${errors.assignmentFile ? 'error' : ''}`}>
          <label htmlFor="assignmentFile">
            Upload your Assignment (PDF only, max 10MB) *
            <div className="file-requirements">File name: {formData.rollNumber}_CAL_ML.pdf</div>
          </label>
          <input
            type="file"
            id="assignmentFile"
            name="assignmentFile"
            accept=".pdf"
            onChange={handleFileChange}
            required
          />
          {errors.assignmentFile && (
            <span className="error-message">{errors.assignmentFile}</span>
          )}
          {formData.assignmentFile && (
            <div className="file-info">
              Selected: {formData.assignmentFile.name} (
              {(formData.assignmentFile.size / 1024 / 1024).toFixed(2)} MB)
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={isSubmitting ? 'submitting' : ''}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span> Submitting...
              </>
            ) : (
              'Submit'
            )}
          </button>
          <button 
            type="button" 
            onClick={() => setFormData({
              email: '',
              name: '',
              rollNumber: '',
              department: 'CSE (AI & ML)',
              year: '3',
              semester: 'V',
              assignmentFile: null
            })}
            className="secondary"
          >
            Clear Form
          </button>
        </div>
      </form>

      <div className="form-footer">
        <p>Never submit passwords through this form.</p>
        <p>This content is neither created nor endorsed by Google.</p>
      </div>
    </div>
  );
};

export default AssignmentForm;