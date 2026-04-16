import React from 'react';
import { Link } from 'react-router-dom';
import './SubmissionSuccess.css';

const SubmissionSuccess = () => {
  return (
    <div className="success-container">
      <h2>Submission Successful!</h2>
      <p>Your Machine Learning Assignment has been successfully submitted.</p>
      <Link to="/" className="back-link">Submit another response</Link>
    </div>
  );
};

export default SubmissionSuccess;