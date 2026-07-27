import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BloggerComponent } from './blogger.component';
import { CricketComponent } from './cricket.component';
import { EventExamplesComponent } from './event-examples.component';
import { OfficeSpaceComponent } from './office-space.component';
import { PostsComponent } from './posts.component';
import { ScoreCalculatorComponent } from './score-calculator.component';
import { StudentPortalComponent } from './student-portal.component';
import { TicketBookingComponent } from './ticket-booking.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    BloggerComponent,
    CricketComponent,
    EventExamplesComponent,
    OfficeSpaceComponent,
    PostsComponent,
    ScoreCalculatorComponent,
    StudentPortalComponent,
    TicketBookingComponent
  ],
  template: `
    <main class="page">
      <header class="hero">
        <p class="eyebrow">Week 5</p>
        <h1>Angular versions of the React exercises</h1>
        <p class="intro">One Angular workspace with the same learning scenarios, converted to Angular components.</p>
      </header>

      <section class="exercise">
        <h2>Exercise 1</h2>
        <h1>Welcome the first session of Angular</h1>
      </section>

      <section class="exercise">
        <h2>Exercise 2</h2>
        <app-student-portal />
      </section>

      <section class="exercise">
        <h2>Exercise 3</h2>
        <app-score-calculator />
      </section>

      <section class="exercise">
        <h2>Exercise 4</h2>
        <app-posts />
      </section>

      <section class="exercise">
        <h2>Exercise 9</h2>
        <app-cricket />
      </section>

      <section class="exercise">
        <h2>Exercise 10</h2>
        <app-office-space />
      </section>

      <section class="exercise">
        <h2>Exercise 11</h2>
        <app-event-examples />
      </section>

      <section class="exercise">
        <h2>Exercise 12</h2>
        <app-ticket-booking />
      </section>

      <section class="exercise">
        <h2>Exercise 13</h2>
        <app-blogger />
      </section>
    </main>
  `,
  styles: [`
    .page {
      max-width: 1100px;
      margin: 0 auto;
      padding: 32px 20px 64px;
    }

    .hero {
      background: linear-gradient(135deg, #102a43, #243b53 60%, #334e68);
      color: #f8fafc;
      border-radius: 24px;
      padding: 32px;
      margin-bottom: 28px;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
    }

    .eyebrow {
      margin: 0 0 8px;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-size: 0.8rem;
      opacity: 0.78;
    }

    .hero h1 {
      margin: 0;
      font-size: clamp(2rem, 4vw, 3.5rem);
    }

    .intro {
      margin: 12px 0 0;
      max-width: 720px;
      line-height: 1.6;
      color: #d9e2ec;
    }

    .exercise {
      background: #ffffff;
      border: 1px solid #d9e2ec;
      border-radius: 20px;
      padding: 24px;
      margin-bottom: 20px;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
    }

    .exercise h2 {
      margin: 0 0 16px;
      color: #334e68;
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .exercise h1 {
      margin: 0;
    }
  `]
})
export class AppComponent {}
