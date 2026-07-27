import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cricket',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="flag; else indianTeam">
      <h1>List of Players</h1>
      <ul>
        <li *ngFor="let player of players; index as index">Mr. {{ player.name }} {{ player.score }}</li>
      </ul>

      <hr />

      <h1>List of Players having Scores Less than 70</h1>
      <ul>
        <li *ngFor="let player of scoreBelow70; index as index">Mr. {{ player.name }} {{ player.score }}</li>
      </ul>
    </div>

    <ng-template #indianTeam>
      <h1>Indian Team</h1>

      <h2>Odd Players</h2>
      <ul>
        <li>First : {{ indianPlayers[0] }}</li>
        <li>Third : {{ indianPlayers[2] }}</li>
        <li>Fifth : {{ indianPlayers[4] }}</li>
      </ul>

      <hr />

      <h2>Even Players</h2>
      <ul>
        <li>Second : {{ indianPlayers[1] }}</li>
        <li>Fourth : {{ indianPlayers[3] }}</li>
        <li>Sixth : {{ indianPlayers[5] }}</li>
      </ul>

      <hr />

      <h2>List of Indian Players Merged</h2>
      <ul>
        <li *ngFor="let player of indianPlayers">Mr. {{ player }}</li>
      </ul>
    </ng-template>
  `
})
export class CricketComponent {
  flag = false;

  players = [
    { name: 'Jack', score: 50 },
    { name: 'Michael', score: 70 },
    { name: 'John', score: 40 },
    { name: 'Ann', score: 61 },
    { name: 'Elisabeth', score: 61 },
    { name: 'Sachin', score: 95 },
    { name: 'Dhoni', score: 100 },
    { name: 'Virat', score: 84 },
    { name: 'Jadeja', score: 64 },
    { name: 'Raina', score: 75 },
    { name: 'Rohit', score: 80 }
  ];

  t20Players = ['First Player', 'Second Player', 'Third Player'];
  ranjiTrophyPlayers = ['Fourth Player', 'Fifth Player', 'Sixth Player'];

  indianPlayers = [...this.t20Players, ...this.ranjiTrophyPlayers];

  get scoreBelow70() {
    return this.players.filter((player) => player.score <= 70);
  }
}
