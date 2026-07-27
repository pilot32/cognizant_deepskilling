import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

interface Post {
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h1>Posts</h1>

      <div *ngFor="let post of posts; trackBy: trackById">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
        <hr />
      </div>
    </div>
  `
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];

  async ngOnInit(): Promise<void> {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = (await response.json()) as Post[];
      this.posts = data.map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body
      }));
    } catch (error) {
      alert(error);
    }
  }

  trackById(index: number, item: Post): number {
    return item.id;
  }
}
