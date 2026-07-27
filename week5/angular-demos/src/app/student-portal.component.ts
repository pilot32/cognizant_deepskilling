import { Component } from '@angular/core';

@Component({
  selector: 'app-student-portal',
  standalone: true,
  template: `
    <div class="container">
      <h3>Welcome to the Home Page of Student Management Portal</h3>
      <h3>Welcome to the About Page of Student Management Portal</h3>
      <h3>Welcome to the Contact Page of Student Management Portal</h3>
    </div>
  `,
  styles: [`
    .container {
      display: grid;
      gap: 12px;
    }

    h3 {
      margin: 0;
    }
  `]
})
export class StudentPortalComponent {}
