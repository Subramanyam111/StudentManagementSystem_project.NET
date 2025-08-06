export interface Student {
  id: string;
  name: string;
  course: string;
  age?: number;
  createdAt: Date;
}

export interface StudentFormData {
  name: string;
  course: string;
  age: string;
}