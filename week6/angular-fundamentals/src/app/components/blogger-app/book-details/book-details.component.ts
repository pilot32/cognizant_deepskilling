import { Component, Input } from '@angular/core';
import { Book } from '../../../models/data';

@Component({
  selector: 'app-book-details',
  standalone: true,
  templateUrl: './book-details.component.html',
})
export class BookDetailsComponent {
  @Input() books: Book[] = [];
}
