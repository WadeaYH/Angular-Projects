import { Component, inject } from '@angular/core';
import { CartService } from '../service/cartService/cart-service';

@Component({
  selector: 'app-cart-add',
  standalone: false,
  templateUrl: './cart-add.html',
})
export class CartAdd {

  cartService = inject(CartService);

  add(){
    this.cartService.addToCart();
  }

  clear(){
    this.cartService.clearCart();
  }

}
