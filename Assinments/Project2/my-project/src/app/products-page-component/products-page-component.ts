import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { productsData } from '../product-data';

@Component({
  selector: 'app-products-page-component',
  standalone: false,
  styleUrl: './products-page-component.css',
  templateUrl: './products-page-component.html',
})
export class ProductsPageComponent {

  products = productsData;

  constructor(private router: Router){}

  viewDetails(id: number){
    this.router.navigate(['/products', id]);
  }

}
