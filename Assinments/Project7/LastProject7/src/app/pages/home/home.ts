import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({ selector: 'app-home', standalone: false, templateUrl: './home.html' })

export class Home {
  heading = 'welcome to electroshop';
  products: Product[];

  constructor(productService: ProductService) {
    this.products = productService.getProducts();
  }

  get availableCount(): number {
    return this.products.filter(product => product.isAvailable).length;
  }

  get discountedCount(): number {
    return this.products.filter(product => product.discount > 0).length;
  }
}
