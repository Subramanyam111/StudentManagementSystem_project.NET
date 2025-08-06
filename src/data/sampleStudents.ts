import { Student } from '../types/Student';

export const sampleStudents: Omit<Student, 'id' | 'createdAt'>[] = [
  {
    name: 'Ananya Sharma',
    course: 'Computer Science & Engineering',
    age: 20
  },
  {
    name: 'Rahul Verma',
    course: 'Mechanical Engineering',
    age: 21
  },
  {
    name: 'Priya Iyer',
    course: 'B.Sc Physics',
    age: 19
  },
  {
    name: 'Amit Joshi',
    course: 'BBA (Bachelor of Business Administration)',
    age: 22
  },
  {
    name: 'Sneha Reddy',
    course: 'BCA (Bachelor of Computer Applications)',
    age: 18
  },
  {
    name: 'Rohit Kumar',
    course: 'MBA - Marketing',
    age: 24
  },
  {
    name: 'Divya Patel',
    course: 'B.Com General',
    age: 20
  },
  {
    name: 'Suresh Yadav',
    course: 'Diploma in Computer Engineering',
    age: 19
  },
  {
    name: 'Fatima Khan',
    course: 'B.Sc Chemistry',
    age: 21
  },
  {
    name: 'Kiran Mehta',
    course: 'BA English Literature',
    age: 22
  }
];