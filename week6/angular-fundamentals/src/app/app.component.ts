import { Component } from '@angular/core';
import { CricketAppComponent } from './components/cricket-app/cricket-app.component';
import { OfficeSpaceRentalComponent } from './components/office-space-rental/office-space-rental.component';
import { EventExamplesComponent } from './components/event-examples/event-examples.component';
import { TicketBookingComponent } from './components/ticket-booking/ticket-booking.component';
import { BloggerAppComponent } from './components/blogger-app/blogger-app.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CricketAppComponent,
    OfficeSpaceRentalComponent,
    EventExamplesComponent,
    TicketBookingComponent,
    BloggerAppComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'angular-fundamentals-week-6';
}
