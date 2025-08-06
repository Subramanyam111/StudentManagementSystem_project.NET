import { Student, StudentFormData } from '../types/Student';
import { sampleStudents } from '../data/sampleStudents';

class StudentService {
  private storageKey = 'students';

  getAllStudents(): Student[] {
    const students = localStorage.getItem(this.storageKey);
    if (!students) return [];
    return JSON.parse(students).map((student: any) => ({
      ...student,
      createdAt: new Date(student.createdAt)
    }));
  }

  seedSampleData(): void {
    const existingStudents = this.getAllStudents();
    if (existingStudents.length > 0) {
      return; // Don't seed if data already exists
    }

    const studentsWithIds: Student[] = sampleStudents.map((student, index) => ({
      ...student,
      id: (Date.now() + index).toString(),
      createdAt: new Date(Date.now() - (sampleStudents.length - index) * 24 * 60 * 60 * 1000) // Spread over past days
    }));

    this.saveStudents(studentsWithIds);
    console.log('Sample data seeded:', studentsWithIds.length, 'students');
  }

  addStudent(formData: StudentFormData): Student {
    const students = this.getAllStudents();
    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      course: formData.course.trim(),
      age: formData.age ? parseInt(formData.age) : undefined,
      createdAt: new Date()
    };
    
    students.push(newStudent);
    this.saveStudents(students);
    return newStudent;
  }

  deleteStudent(id: string): boolean {
    const students = this.getAllStudents();
    const filteredStudents = students.filter(student => student.id !== id);
    
    if (students.length === filteredStudents.length) {
      return false; // Student not found
    }
    
    this.saveStudents(filteredStudents);
    return true;
  }

  getStudentById(id: string): Student | null {
    const students = this.getAllStudents();
    return students.find(student => student.id === id) || null;
  }

  private saveStudents(students: Student[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }
}

export const studentService = new StudentService();