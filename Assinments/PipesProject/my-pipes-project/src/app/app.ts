import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'wadea yahya';
  city = 'CAIRO';
  price = 1500.5;
  rating = 4.56789;
  discount = 0.25;
  text = 'Angular pipes are easy';
  products = ['Laptop', 'Phone', 'Tablet', 'Mouse', 'Keyboard'];
}
