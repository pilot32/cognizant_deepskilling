import { Component } from '@angular/core';
import { BlogDetailsComponent } from './blog-details/blog-details.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { CourseDetailsComponent } from './course-details/course-details.component';
import { blogs, books, courses } from '../../models/data';

@Component({
  selector: 'app-blogger-app',
  standalone: true,
  imports: [CourseDetailsComponent, BookDetailsComponent, BlogDetailsComponent],
  templateUrl: './blogger-app.component.html',
})
export class BloggerAppComponent {
  title = 'blogger-app';
  showCourses = true;
  showBooks = true;
  showBlogs = true;
  courses = courses;
  books = books;
  blogs = blogs;
}
