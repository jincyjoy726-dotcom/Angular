import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  name: string = "Jincy";
  age: number = 20;
   updateStudent() {
    this.name = "Jinz";
    this.age = 23;
   }

}
