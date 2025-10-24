import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`).pipe(
      catchError(err => {
        console.error('❌ Failed to load users', err);
        return throwError(() => new Error('მომხმარებლების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`).pipe(
      catchError(err => {
        console.error(`❌ Failed to load user ${id}`, err);
        return throwError(() => new Error('მომხმარებლის მონაცემების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }
}
