
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor() { }

  private students = [
    { id: 1, name: 'Alice Smith', major: 'Computer Science' },
    { id: 2, name: 'Bob Johnson', major: 'Physics' },
    { id: 3, name: 'Charlie Brown', major: 'Mathematics' },
    { id: 4, name: 'Diana Prince', major: 'Biology' }
  ];

  getStudents() {
    return this.students;
  }
}