import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({ selector: 'app-special-offers', standalone: false, templateUrl: './special-offers.html' })
export class SpecialOffers {
  offers: Product[];

  constructor(productService: ProductService) {
    this.offers = productService.getSpecialOffers();
  }
}
