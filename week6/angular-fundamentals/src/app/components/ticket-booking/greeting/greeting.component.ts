import { Component, Input } from '@angular/core';
import { UserGreetingComponent } from './user-greeting/user-greeting.component';
import { GuestGreetingComponent } from './guest-greeting/guest-greeting.component';

@Component({
  selector: 'app-greeting',
  standalone: true,
  imports: [UserGreetingComponent, GuestGreetingComponent],
  templateUrl: './greeting.component.html',
})
export class GreetingComponent {
  @Input() isLoggedIn = false;
}
