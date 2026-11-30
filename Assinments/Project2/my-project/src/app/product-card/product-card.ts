import { sign } from 'crypto';
import { Product } from './../product-list-component/product-list-component';
import { Products } from './../products/products';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: false,
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

  cardSize = signal(0);

  imgSize = signal(0);

  fontSize = signal(0);

  cart= signal(0);

  // role = signal(true);

  // roleText = signal("");

  products = [
  { id: 1, stock: 5, img : 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSkSz3QT5bDFjgPV4lE20RhUeGD2YEZvPY8S6DnJyrXbC4NHQzFxHBLW6i3w04p-pLMYXY--NumFvrHiye71_UeKok2k7x8T7ZP9pudya8FW8AlxONtAy2L&usqp=CAc', name: 'Laptop', price: 500 },
  { id: 2, stock: 6, img : 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQq1uh-kN-nlkN7Hyd-W49399nWnu5xUMtg6l4AjNOeNpr1hZAxhkGbn7bWbkybU8L-7N-8DmXuAjMQ86ZjizUjkWKL4NPcQNhHy2YxsIJNPkmdAZ0Ls4pkOttR-TzEHMcCr_-1W5i0&usqp=CAc', name: 'Mouse', price: 20 },
  { id: 3, stock: 0, img : 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT4xwVwDiWCFhGLlBwzQnJPIYMt3ndcBSFpsIh_uQh3lsNetg7Y7PtudSfTH3axOiGm5gROY0TBB17CoMKdVpXWPCVJzw1oxgpo6RGQrMqQ59YMNFCernGLIxyZPgaAWt7qfyVyYzgqtow&usqp=CAc', name: 'Keyboard', price: 40 }
  ];

  addToCart(){
    this.cart.update(curr => curr + 1);
  }


  // switchRole(){
  //   if(this.role()) this.roleText.set("Admin");
  //   else this.roleText.set("Customer");
  // }
}
