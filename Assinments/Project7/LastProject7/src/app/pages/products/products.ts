import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({ selector: 'app-products', standalone: false, templateUrl: './products.html' })
export class Products {
  products: Product[];

  constructor(productService: ProductService) {
    this.products = productService.getProducts();
  }
}
