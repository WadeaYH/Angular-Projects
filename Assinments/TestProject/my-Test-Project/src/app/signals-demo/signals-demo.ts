import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  standalone: false,
  styleUrl: './signals-demo.css',
  templateUrl: './signals-demo.html',
})
export class SignalsDemo {

  // A signal is a box that holds a value. Angular updates the page when the value changes.
  // Create a signal with signal(startValue)
  counter = signal(0);
  userName = signal("Wadea");
  isLoggedIn = signal(false);

  // set() replaces the value with a new one
  resetCounter(){
    this.counter.set(0);
  }

  changeName(){
    this.userName.set("Ahmad");
  }

  // update() uses the old value to make the new value
  increase(){
    this.counter.update(oldValue => oldValue + 1);
  }

  decrease(){
    this.counter.update(oldValue => oldValue - 1);
  }

  toggleLogin(){
    this.isLoggedIn.update(oldValue => !oldValue);
  }

  // To read a signal in TypeScript, call it like a function: this.counter()
  showCounter(){
    alert("Counter value is " + this.counter());
  }

}
