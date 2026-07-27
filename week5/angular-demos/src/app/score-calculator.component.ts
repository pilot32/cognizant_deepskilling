import { Component } from '@angular/core';

@Component({
  selector: 'app-score-calculator',
  standalone: true,
  template: `
    <div class="formatstyle">
      <h1><span class="title">Student Details:</span></h1>

      <div class="Name"><b><span>Name: </span></b><span>{{ studentName }}</span></div>
      <div class="School"><b><span>School: </span></b><span>{{ school }}</span></div>
      <div class="Total"><b><span>Total: </span></b><span>{{ total }}</span><span> Marks</span></div>
      <div class="Score"><b>Score: </b><span>{{ calcScore(total, goal) }}</span></div>
    </div>
  `,
  styles: [`
    .Name {
      font-weight: 300;
      color: blue;
    }

    .School {
      color: crimson;
    }

    .Total {
      color: darkmagenta;
    }

    .Score {
      color: forestgreen;
    }

    .formatstyle {
      text-align: center;
      font-size: large;
    }

    .title {
      color: brown;
    }
  `]
})
export class ScoreCalculatorComponent {
  studentName = 'Steeve';
  school = 'DNV Public School';
  total = 284;
  goal = 3;

  calcScore(total: number, goal: number): string {
    return ((total / goal).toFixed(2) + '%');
  }
}
