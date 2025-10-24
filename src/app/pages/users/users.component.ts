import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  private usersService = inject(UsersService);
  users$: Observable<User[]> = this.usersService.getUsers();

  searchTerm: string = ''; 

  filterUsers(users: User[]) {
    const term = this.searchTerm.toLowerCase().trim();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.username.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
    );
  }
}
