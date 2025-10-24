import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostsService, Post } from '../../services/posts.service';
import { UsersService} from '../../services/users.service';
import { User } from '../../models/user.model';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-user-posts',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-posts.component.html',
  styleUrl: './user-posts.component.scss'
})
export class UserPostsComponent {
  private route = inject(ActivatedRoute);
  private postsService = inject(PostsService);
  private usersService = inject(UsersService);

  user$: Observable<User> = this.route.paramMap.pipe(
    switchMap(params => {
      const id = Number(params.get('id'));
      return this.usersService.getUserById(id);
    })
  );

  posts$: Observable<Post[]> = this.route.paramMap.pipe(
    switchMap(params => {
      const id = Number(params.get('id'));
      return this.postsService.getPostsByUser(id);
    })
  );

  selectedPost: Post | null = null;

  openDetails(post: Post) {
    this.selectedPost = post;
  }

  closeDetails() {
    this.selectedPost = null;
  }
}