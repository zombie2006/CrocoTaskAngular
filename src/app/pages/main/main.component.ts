import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
  private usersService = inject(UsersService);
  private router = inject(Router);

  users$: Observable<User[]> = this.usersService.getUsers();

  searchTerm: string = ''; 

  goToPosts(userId: number) {
    this.router.navigate(['/user', userId, 'posts']);
  }

  filterUsers(users: User[]) {
    const term = this.searchTerm.toLowerCase().trim();
    return users.filter(user => user.name.toLowerCase().includes(term));
  }
}
