import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService, PostWithUser } from '../../services/posts.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss'
})
export class PostsComponent {
  private postsService = inject(PostsService);
  posts$: Observable<PostWithUser[]> = this.postsService.getPostsWithUsers();

  selectedPost: PostWithUser | null = null;

  openDetails(post: PostWithUser) {
    this.selectedPost = post;
  }

  closeDetails() {
    this.selectedPost = null;
  }
}
