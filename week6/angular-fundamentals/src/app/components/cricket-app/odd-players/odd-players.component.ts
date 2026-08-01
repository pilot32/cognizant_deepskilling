import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-odd-players',
  standalone: true,
  templateUrl: './odd-players.component.html',
})
export class OddPlayersComponent {
  @Input() first = '';
  @Input() third = '';
  @Input() fifth = '';
}
