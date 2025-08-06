import React, { useState, useEffect } from 'react';
import { Student } from '../types/Student';
import { studentService } from '../services/StudentService';

interface StudentListProps {
  onCreateClick: () => void;
}

export const StudentList: React.FC<StudentListProps> = ({ onCreateClick }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    // Seed sample data if no students exist
    studentService.seedSampleData();
    loadStudents();
    console.log('StudentList mounted, students loaded:', students.length);
  }, []);

  const loadStudents = () => {
    const allStudents = studentService.getAllStudents();
    console.log('Loading students:', allStudents.length);
    setStudents(allStudents);
  };

  const handleDelete = (id: string) => {
    if (studentService.deleteStudent(id)) {
      loadStudents();
      setDeleteConfirm(null);
    }
  };

  const formatAge = (age?: number) => {
    return age ? `${age} years` : 'N/A';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h4 mb-1">Students List</h2>
          <p className="text-muted mb-0">Manage all student records</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={onCreateClick}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add New Student
        </button>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-people display-1 text-muted"></i>
          <h3 className="h5 text-muted mt-3">No Students Found</h3>
          <p className="text-muted">Start by adding your first student record or refresh to load sample data.</p>
          <button
            className="btn btn-primary"
            onClick={onCreateClick}
          >
            Add First Student
          </button>
          <div className="mt-3">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => {
                // Clear existing data first
                localStorage.removeItem('students');
                studentService.seedSampleData();
                loadStudents();
              }}
            >
              Reset & Load Sample Data
            </button>
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-primary">
              <tr>
                <th scope="col" className="fw-semibold">Name</th>
                <th scope="col" className="fw-semibold">Course</th>
                <th scope="col" className="fw-semibold">Age</th>
                <th scope="col" className="fw-semibold">Added On</th>
                <th scope="col" className="fw-semibold text-center" style={{ width: '120px' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="fw-medium">{student.name}</td>
                  <td>
                    <span className="badge bg-secondary">{student.course}</span>
                  </td>
                  <td className="text-muted">{formatAge(student.age)}</td>
                  <td className="text-muted">{formatDate(student.createdAt)}</td>
                  <td className="text-center">
                    {deleteConfirm === student.id ? (
                      <div className="btn-group btn-group-sm" role="group">
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(student.id)}
                        >
                          <i className="bi bi-check"></i>
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => setDeleteConfirm(null)}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => setDeleteConfirm(student.id)}
                        title="Delete student"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="text-muted">
              Total: {students.length} student{students.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};