import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { Employee, EmployeeService } from '../employee';

@Component({
  selector: 'app-employee-list',
  standalone: true, 
  imports: [CommonModule, RouterModule], 
  templateUrl: './employee-list.html',
  
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
  }

  deleteEmployee(id: string): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id);
      this.employees = this.employeeService.getEmployees();
      
    }
  }
}
