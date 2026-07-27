import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blogger',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="box" *ngIf="showCourses">
        <h1>Course Details</h1>
        <ul>
          <li *ngFor="let course of courses">
            <h2>{{ course.cname }}</h2>
            <h4>{{ course.date }}</h4>
          </li>
        </ul>
      </div>

      <div class="box" *ngIf="showBooks; else hiddenBooks">
        <h1>Book Details</h1>
        <ul>
          <li *ngFor="let book of books">
            <h3>{{ book.bname }}</h3>
            <h4>{{ book.price }}</h4>
          </li>
        </ul>
      </div>

      <div class="box" *ngIf="showBlogs; else hiddenBlogs">
        <h1>Blog Details</h1>
        <ul>
          <li *ngFor="let blog of blogs">
            <h2>{{ blog.title }}</h2>
            <h4>{{ blog.author }}</h4>
            <p>{{ blog.content }}</p>
          </li>
        </ul>
      </div>
    </div>

    <ng-template #hiddenBooks></ng-template>
    <ng-template #hiddenBlogs></ng-template>
  `,
  styles: [`
    .container {
      display: flex;
      justify-content: space-around;
      margin-top: 40px;
      gap: 20px;
      flex-wrap: wrap;
    }

    .box {
      border-left: 4px solid green;
      padding-left: 20px;
      width: 250px;
      background: #fff;
      border-radius: 12px;
      padding-top: 12px;
      padding-bottom: 12px;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
    }
  `]
})
export class BloggerComponent {
  showBooks = true;
  showBlogs = true;
  showCourses = true;

  courses = [
    { id: 1, cname: 'Angular', date: '4/5/2021' },
    { id: 2, cname: 'React', date: '6/3/2021' }
  ];

  books = [
    { id: 101, bname: 'Master React', price: 670 },
    { id: 102, bname: 'Deep Dive into Angular 11', price: 800 },
    { id: 103, bname: 'Mongo Essentials', price: 450 }
  ];

  blogs = [
    {
      id: 1,
      title: 'React Learning',
      author: 'Stephen Biz',
      content: 'Welcome to learning React!'
    },
    {
      id: 2,
      title: 'Installation',
      author: 'Schwezdenier',
      content: 'You can install React from npm.'
    }
  ];
}
