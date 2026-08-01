import { Component } from '@angular/core';
import { GreetingComponent } from './greeting/greeting.component';
import { LoginButtonComponent } from './login-button/login-button.component';
import { LogoutButtonComponent } from './logout-button/logout-button.component';

@Component({
  selector: 'app-ticket-booking',
  standalone: true,
  imports: [GreetingComponent, LoginButtonComponent, LogoutButtonComponent],
  templateUrl: './ticket-booking.component.html',
})
export class TicketBookingComponent {
  title = 'ticket-booking-app';
  isLoggedIn = false;

  handleLogin(): void {
    this.isLoggedIn = true;
  }

  handleLogout(): void {
    this.isLoggedIn = false;
  }
}
