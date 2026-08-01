import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-logout-button',
  standalone: true,
  templateUrl: './logout-button.component.html',
})
export class LogoutButtonComponent {
  @Output() clicked = new EventEmitter<void>();
}
