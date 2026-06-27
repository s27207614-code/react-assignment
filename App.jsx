import React, { useState } from 'react';

// ==========================================
// 1. CHILD COMPONENT: StudentForm
// ==========================================
function StudentForm({ onAddStudent }) {
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: Check for empty fields
    if (!rollNo.trim() || !name.trim() || !marks.trim()) {
      setError('All fields are required!');
      return;
    }

    // Validation: Marks validation (0-100)
    const numericMarks = Number(marks);
    if (isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError('Please enter valid marks between 0 and 100.');
      return;
    }

    // Pass validated data up to Parent (App)
    onAddStudent({ rollNo: rollNo.trim(), name: name.trim(), marks: numericMarks });

    // Reset Form Fields & Clear Errors
    setRollNo('');
    setName('');
    setMarks('');
    setError('');
  };

  return (
    <div className="form-container">
      <h3>Add New Student</h3>
      {error && <p className="error-msg">{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Roll Number</label>
          <input 
            type="text" 
            value={rollNo} 
            onChange={(e) => setRollNo(e.target.value)} 
            placeholder="e.g., S101"
          />
        </div>

        <div className="form-group">
          <label>Student Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="e.g., Alex Smith"
          />
        </div>

        <div className="form-group">
          <label>Marks</label>
          <input 
            type="number" 
            value={marks} 
            onChange={(e) => setMarks(e.target.value)} 
            placeholder="e.g., 85"
          />
        </div>

        <button type="submit" className="btn-submit">Add Record</button>
      </form>
    </div>
  );
}

// ==========================================
// 2. CHILD COMPONENT: StudentList
// ==========================================
function StudentList({ students, onDeleteStudent }) {
  return (
    <div className="list-container">
      <h3>Student Records</h3>
      
      {/* Conditional Rendering: Show fallback text if array is empty */}
      {students.length === 0 ? (
        <p className="no-data">No student records found. Insert details above.</p>
      ) : (
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Marks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={index}>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.marks}%</td>
                  <td>
                    <button 
                      className="btn-delete" 
                      onClick={() => onDeleteStudent(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. MAIN PARENT COMPONENT: App
// ==========================================
export default function App() {
  const [students, setStudents] = useState([]);

  // Add new student record to array state
  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  // Delete student record by filtering out selected index
  const deleteStudent = (indexToDelete) => {
    const updatedList = students.filter((_, index) => index !== indexToDelete);
    setStudents(updatedList);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Student Management System</h1>
      </header>
      <main className="app-main">
        <StudentForm onAddStudent={addStudent} />
        <StudentList students={students} onDeleteStudent={deleteStudent} />
      </main>
    </div>
  );
}
