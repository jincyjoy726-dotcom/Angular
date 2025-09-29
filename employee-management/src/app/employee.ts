import { Injectable } from '@angular/core';
    export interface Employee {
      id: string;
      name: string;
      position: string;
      email: string;
    }

    @Injectable({
      providedIn: 'root'
    })
    export class EmployeeService {

      // This is our "in-memory" database.
      private employees: Employee[] = [
        { id: 'emp101', name: 'Alice Johnson', position: 'Software Engineer', email: 'alice.j@example.com' },
        { id: 'emp102', name: 'Bob Williams', position: 'Project Manager', email: 'bob.w@example.com' },
        { id: 'emp103', name: 'Charlie Davis', position: 'UI/UX Designer', email: 'charlie.d@example.com' }
      ];

      constructor() { }

      
      getEmployees(): Employee[] {
        return this.employees;
      }

      // Finds a single employee by their ID.
      getEmployee(id: string): Employee | undefined {
        return this.employees.find(emp => emp.id === id);
      }

//       Adds a new employee to the list.
      addEmployee(employee: Omit<Employee, 'id'>): void {
  const newEmployee: Employee = {
    id: `emp${new Date().getTime()}`, 
    ...employee
  };
  this.employees.push(newEmployee);
}

      // Updates an existing employee.
      updateEmployee(updatedEmployee: Employee): void {
        const index = this.employees.findIndex(emp => emp.id === updatedEmployee.id);
        if (index !== -1) {
          this.employees[index] = updatedEmployee;
        }
      }

      // Deletes an employee by their ID.
      deleteEmployee(id: string): void {
        this.employees = this.employees.filter(emp => emp.id !== id);
      }
    }
    