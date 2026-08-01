import { Component, Input } from '@angular/core';
import { Course } from '../../../models/data';

@Component({
  selector: 'app-course-details',
  standalone: true,
  templateUrl: './course-details.component.html',
})
export class CourseDetailsComponent {
  @Input() courses: Course[] = [];
}
