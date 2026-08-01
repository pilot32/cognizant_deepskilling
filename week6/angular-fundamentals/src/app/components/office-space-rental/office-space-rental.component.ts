import { Component } from '@angular/core';

interface Office {
  name: string;
  rent: number;
  address: string;
}

@Component({
  selector: 'app-office-space-rental',
  standalone: true,
  templateUrl: './office-space-rental.component.html',
})
export class OfficeSpaceRentalComponent {
  title = 'office-space-rental-app';
  offices: Office[] = [
    { name: 'Sky Tower', rent: 55000, address: 'Hyderabad' },
    { name: 'Tech Park', rent: 75000, address: 'Bangalore' },
    { name: 'Cyber Hub', rent: 45000, address: 'Chennai' },
  ];
}
