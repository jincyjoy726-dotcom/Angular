import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user';
@Component({
  selector: 'app-user',
  imports: [CommonModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent implements OnInit {

  
  users: any[] = [];
  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.userService.getUsers().subscribe(data => {
        console.log(data); 
        this.users = data;
      });
  }
}
