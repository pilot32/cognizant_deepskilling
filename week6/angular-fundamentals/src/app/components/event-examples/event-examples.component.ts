import { Component } from '@angular/core';
import { CurrencyConverterComponent } from './currency-converter/currency-converter.component';

@Component({
  selector: 'app-event-examples',
  standalone: true,
  imports: [CurrencyConverterComponent],
  templateUrl: './event-examples.component.html',
})
export class EventExamplesComponent {
  title = 'event-examples-app';
  count = 0;

  increment(): void {
    this.count = this.count + 1;
  }

  decrement(): void {
    this.count = this.count - 1;
  }

  sayHello(): void {
    alert('Hello! Member');
  }

  increase(): void {
    this.increment();
    this.sayHello();
  }

  sayWelcome(message: string): void {
    alert(message);
  }

  onPress(): void {
    alert('I was clicked');
  }
}
