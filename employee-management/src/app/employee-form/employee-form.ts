   import { Component, OnInit } from '@angular/core';
    import { ActivatedRoute, Router } from '@angular/router'; // We need these to read the URL and navigate
    import { Employee, EmployeeService } from '../employee';
    import { FormsModule } from '@angular/forms';
    import { CommonModule } from '@angular/common';


    @Component({
      selector: 'app-employee-form',
      templateUrl: './employee-form.html',
      imports: [CommonModule, FormsModule]
    })
    export class EmployeeFormComponent implements OnInit {

      employee: Omit<Employee, 'id'> | Employee = { name: '', position: '', email: '' };
      isEditMode = false;

      // We inject ActivatedRoute to get information about the current URL (like the ID).
      constructor(
        private employeeService: EmployeeService,
        private router: Router,
        private route: ActivatedRoute
      ) { }

      ngOnInit(): void {
        // We get the 'id' from the URL.
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
          // If an ID exists, we are in "Edit Mode".
          this.isEditMode = true;
          const existingEmployee = this.employeeService.getEmployee(id);
          if (existingEmployee) {
            this.employee = { ...existingEmployee }; // Set the form model to this employee's data
          }
        }
        // If there's no ID, we are in "Add Mode", and the form starts empty.
      }

      onSubmit(): void {
        if (this.isEditMode) {
          this.employeeService.updateEmployee(this.employee as Employee);
        }
         else {
          this.employeeService.addEmployee(this.employee);
        }
       
        this.router.navigate(['/employees']);
      }
    }