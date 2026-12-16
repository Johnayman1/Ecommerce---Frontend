import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { INewUser, IUser } from '../../core/models/user.model';
import { UsersService } from '../../core/services/users-service';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  private _userService = inject(UsersService);
  private cdr = inject(ChangeDetectorRef);
  users: IUser[] = [];
  filteredUsers: IUser[] = [];
  searchTerm = '';

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers(): void {
    this._userService.getAllUsers().subscribe({
      next: (res) => {
        this.users = res.data;
        this.filteredUsers = [...this.users];
        this.cdr.detectChanges()
      },
      error: (err) => console.log(err),
    });
  }

  searchUsers(): void {
    const term = this.searchTerm.toLowerCase().trim();

    this.filteredUsers = this.users.filter(
      (user) => user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term),
    );
  }
}
