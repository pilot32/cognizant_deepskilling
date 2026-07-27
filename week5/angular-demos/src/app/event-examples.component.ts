import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';

@Component({
  selector: 'app-event-examples',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="margin: 30px;">
      <h2>{{ count }}</h2>

      <button (click)="incrementValue(); sayHello()">Increment</button>

      <br /><br />

      <button (click)="decrementValue()">Decrement</button>

      <br /><br />

      <button (click)="sayWelcome('welcome')">Say welcome</button>

      <br /><br />

      <button (click)="handleClick()">Click on me</button>

      <br /><br />

      <h1 style="color: green;">Currency Convertor!!!</h1>

      <form (ngSubmit)="handleSubmit()">
        <label>Amount: </label>
        <input type="number" name="amount" [(ngModel)]="amount" />

        <br /><br />

        <label>Currency: </label>
        <input type="text" name="currency" [(ngModel)]="currency" />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  `
})
export class EventExamplesComponent {
  count = 0;
  amount = '';
  currency = '';

  incrementValue(): void {
    this.count += 1;
  }

  decrementValue(): void {
    this.count -= 1;
  }

  sayHello(): void {
    alert('Hello! Member!');
  }

  sayWelcome(message: string): void {
    alert(message);
  }

  handleClick(): void {
    alert('I was clicked');
  }

  handleSubmit(): void {
    const euro = Number(this.amount) * 80;
    alert('Converting to Euro Amount is ' + euro);
  }
}
