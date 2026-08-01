import { Component, Input } from '@angular/core';
import { Blog } from '../../../models/data';

@Component({
  selector: 'app-blog-details',
  standalone: true,
  templateUrl: './blog-details.component.html',
})
export class BlogDetailsComponent {
  @Input() blogs: Blog[] = [];
}
