import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const AdminPanel = () => {
  const [submissions, setSubmissions] = useState([]);
  const [studentStatus, setStudentStatus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [submissionsRes, statusRes] = await Promise.all([
        axios.get('/api/submissions', { auth: { username, password } }),
        axios.get('/api/students/status', { auth: { username, password } })
      ]);
      setSubmissions(submissionsRes.data);
      setStudentStatus(statusRes.data);
      setIsLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch data');
      setIsLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username:</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Assignment Submission Status</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      {isLoading ? (
        <p>Loading data...</p>
      ) : (
        <>
          <div className="stats">
            <p>Total Students: {studentStatus.length}</p>
            <p>Submitted: {studentStatus.filter(s => s.submitted).length}</p>
            <p>Pending: {studentStatus.filter(s => !s.submitted).length}</p>
          </div>

          <h3>Submission Status by Student</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Submission Date</th>
                </tr>
              </thead>
              <tbody>
                {studentStatus.map((student) => (
                  <tr key={student.rollNumber}>
                    <td>{student.rollNumber}</td>
                    <td>{student.name}</td>
                    <td className={student.submitted ? 'submitted' : 'pending'}>
                      {student.submitted ? 'Submitted' : 'Pending'}
                    </td>
                    <td>
                      {student.submitted 
                        ? new Date(student.submissionDate).toLocaleString() 
                        : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>All Submissions</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Year/Semester</th>
                  <th>Submission Date</th>
                  <th>File</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission) => (
                  <tr key={submission._id}>
                    <td>{submission.rollNumber}</td>
                    <td>{submission.name}</td>
                    <td>{submission.email}</td>
                    <td>{submission.department}</td>
                    <td>{submission.year}/{submission.semester}</td>
                    <td>{new Date(submission.submissionDate).toLocaleString()}</td>
                    <td>
                      <a 
                        href={`http://localhost:5000/${submission.filePath}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Download
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminPanel;