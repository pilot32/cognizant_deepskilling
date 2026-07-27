import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-office-space',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>{{ heading }}, at Affordable Range</h1>

      <img [src]="officeImage" width="250" height="200" alt="Office Space" />

      <div *ngFor="let item of officeList; index as index">
        <h2>Name: {{ item.Name }}</h2>
        <h3 [class.textRed]="item.Rent <= 60000" [class.textGreen]="item.Rent > 60000">
          Rent: Rs. {{ item.Rent }}
        </h3>
        <h3>Address: {{ item.Address }}</h3>
        <hr />
      </div>
    </div>
  `,
  styles: [`
    .textRed {
      color: red;
      font-weight: bold;
    }

    .textGreen {
      color: green;
      font-weight: bold;
    }

    .container {
      margin: 30px;
      font-family: Arial;
    }

    img {
      margin-bottom: 20px;
    }
  `]
})
export class OfficeSpaceComponent {
  heading = 'Office Space';
  officeImage =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="360" viewBox="0 0 500 360"><rect width="500" height="360" fill="#cbd5e1"/><rect x="85" y="70" width="330" height="220" rx="16" fill="#334155"/><rect x="120" y="105" width="60" height="60" fill="#f8fafc"/><rect x="220" y="105" width="60" height="60" fill="#f8fafc"/><rect x="320" y="105" width="60" height="60" fill="#f8fafc"/><rect x="120" y="195" width="60" height="60" fill="#f8fafc"/><rect x="220" y="195" width="60" height="60" fill="#f8fafc"/><rect x="320" y="195" width="60" height="60" fill="#f8fafc"/></svg>'
    );

  officeList = [
    { Name: 'DBS', Rent: 50000, Address: 'Chennai' },
    { Name: 'Regus', Rent: 65000, Address: 'Hyderabad' },
    { Name: 'WeWork', Rent: 80000, Address: 'Bangalore' }
  ];
}
