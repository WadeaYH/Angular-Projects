import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details-page-component',
  standalone: false,
  styleUrl: './product-details-page-component.css',
  templateUrl: './product-details-page-component.html',
})
export class ProductDetailsPageComponent {

  productService = inject(ProductService);

  route = inject(ActivatedRoute);

  id: number = 0;

  product: Product | undefined;

  constructor(){
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProductById(this.id);
  }

}
