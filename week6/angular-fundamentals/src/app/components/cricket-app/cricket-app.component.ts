import { Component } from '@angular/core';
import { ListOfPlayersComponent } from './list-of-players/list-of-players.component';
import { IndianPlayersComponent } from './indian-players/indian-players.component';

@Component({
  selector: 'app-cricket-app',
  standalone: true,
  imports: [ListOfPlayersComponent, IndianPlayersComponent],
  templateUrl: './cricket-app.component.html',
})
export class CricketAppComponent {
  flag = true;

  toggleView(): void {
    this.flag = !this.flag;
  }
}
