import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-login-button',
  standalone: true,
  templateUrl: './login-button.component.html',
})
export class LoginButtonComponent {
  @Output() clicked = new EventEmitter<void>();
}
