import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-currency-converter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './currency-converter.component.html',
})
export class CurrencyConverterComponent {
  amount: number | null = null;

  handleSubmit(): void {
    const convertedAmount = (this.amount ?? 0) * 80;
    alert('Converting to Euro Amount is ' + convertedAmount);
  }
}
