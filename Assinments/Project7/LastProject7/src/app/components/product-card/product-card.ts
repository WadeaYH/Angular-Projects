import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input() product!: Product;

  constructor(public productService: ProductService) {}
}
