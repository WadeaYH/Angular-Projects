import { Service, signal } from '@angular/core';

@Service()
export class CartService {

  cartCount = signal(0);

  addToCart(){
    this.cartCount.update(oldValue => oldValue + 1);
  }

  clearCart(){
    this.cartCount.set(0);
  }

}
