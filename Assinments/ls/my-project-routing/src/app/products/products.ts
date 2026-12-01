import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
})
export class Products {

  constructor(private router: Router){}

  openProduct(id: number){
    this.router.navigate(['/products', id]);
  }

}
