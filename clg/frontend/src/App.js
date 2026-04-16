import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AssignmentForm from './components/AssignmentForm';
import SubmissionSuccess from './components/SubmissionSuccess';
import AdminPanel from './components/AdminPanel';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<AssignmentForm />} />
          <Route path="/success" element={<SubmissionSuccess />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<div style={{ padding: 24 }}>Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
