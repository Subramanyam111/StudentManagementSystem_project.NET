import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { StudentList } from './components/StudentList';
import { StudentForm } from './components/StudentForm';
import { studentService } from './services/StudentService';
import { StudentFormData } from './types/Student';

type ViewType = 'list' | 'create';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('list');

  const handleCreateStudent = (formData: StudentFormData) => {
    try {
      studentService.addStudent(formData);
      setCurrentView('list');
    } catch (error) {
      console.error('Error creating student:', error);
      // In a real app, you'd show an error message to the user
    }
  };

  const handleShowCreateForm = () => {
    setCurrentView('create');
  };

  const handleShowList = () => {
    setCurrentView('list');
  };

  const getTitle = (): string => {
    switch (currentView) {
      case 'create':
        return 'Add New Student';
      default:
        return 'Student Management System';
    }
  };

  return (
    <Layout title={getTitle()}>
      {currentView === 'list' && (
        <StudentList onCreateClick={handleShowCreateForm} />
      )}
      
      {currentView === 'create' && (
        <StudentForm 
          onSubmit={handleCreateStudent}
          onCancel={handleShowList}
        />
      )}
    </Layout>
  );
}

export default App;