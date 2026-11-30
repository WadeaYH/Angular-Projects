import { serverRoutes } from './../app.routes.server';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-directive-sub',
  standalone: false,
  styleUrl: './directive-sub.css',
  templateUrl: './directive-sub.html',
})
export class DirectiveSub {

  isSuccess = signal(true);

  textSize = signal(5);

  increaseNumber = signal(0);



  cart = [
  { id: 1, name: 'Laptop', price: 500 },
  { id: 2, name: 'Mouse', price: 20 },
  { id: 3, name: 'Keyboard', price: 40 }
];


  changeStatus(){
    if(this.isSuccess()) this.isSuccess.set(false);
    else this.isSuccess.set(true);
  }

  increaseTextSize(){
    this.textSize.update(value => value + this.increaseNumber());
  }

  decreaseTextSize(){
    if(this.textSize() > 0) this.textSize.update(value => value - this.increaseNumber())
  }


}
