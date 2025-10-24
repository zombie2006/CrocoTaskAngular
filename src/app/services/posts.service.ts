import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError, forkJoin, map } from 'rxjs';
import { User } from '../models/user.model';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostWithUser extends Post {
  user?: User;
}

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts`).pipe(
      catchError(err => {
        console.error('❌ Failed to load posts', err);
        return throwError(() => new Error('პოსტების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }

  getPostsByUser(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts?userId=${userId}`).pipe(
      catchError(err => {
        console.error(`❌ Failed to load posts for user ${userId}`, err);
        return throwError(() => new Error('მომხმარებლის პოსტების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }

  getPostsWithUsers(): Observable<PostWithUser[]> {
    const posts$ = this.http.get<Post[]>(`${this.baseUrl}/posts`);
    const users$ = this.http.get<User[]>(`${this.baseUrl}/users`);

    return forkJoin([posts$, users$]).pipe(
      map(([posts, users]) =>
        posts.map(post => ({
          ...post,
          user: users.find(u => u.id === post.userId),
        }))
      ),
      catchError(err => {
        console.error('❌ Failed to load posts with users', err);
        return throwError(() => new Error('პოსტებისა და მომხმარებლების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }
}
