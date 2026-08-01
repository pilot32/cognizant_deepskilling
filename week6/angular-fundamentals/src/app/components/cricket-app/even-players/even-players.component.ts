import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-even-players',
  standalone: true,
  templateUrl: './even-players.component.html',
})
export class EvenPlayersComponent {
  @Input() second = '';
  @Input() fourth = '';
  @Input() sixth = '';
}
