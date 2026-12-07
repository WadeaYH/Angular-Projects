import { Component, inject } from '@angular/core';
import { CartService } from '../service/cartService/cart-service';

@Component({
  selector: 'app-cart-badge',
  standalone: false,
  templateUrl: './cart-badge.html',
})
export class CartBadge {

  cartService = inject(CartService);

}
