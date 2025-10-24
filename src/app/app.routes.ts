import { Routes } from '@angular/router';
import { MainComponent } from './pages/main/main.component';
import { UsersComponent } from './pages/users/users.component';
import { PostsComponent } from './pages/posts/posts.component';
import { UserPostsComponent } from './pages/user-posts/user-posts.component';
import { DealsComponent } from './pages/deals/deals.component';

export const routes: Routes = [
  { path: '', component: MainComponent }, 
  { path: 'users', component: UsersComponent },
  { path: 'posts', component: PostsComponent },
  { path: 'user/:id/posts', component: UserPostsComponent },
  { path: 'deals', component: DealsComponent},
  { path: '**', redirectTo: '' } 
];
