import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products-page-component',
  standalone: false,
  styleUrl: './products-page-component.css',
  templateUrl: './products-page-component.html',
})
export class ProductsPageComponent implements OnInit {

  productService = inject(ProductService);

  router = inject(Router);

  products = signal<Product[]>([]);

  ngOnInit(){
    this.loadProducts();
  }

  loadProducts(){
    this.productService.getProductsObservable().subscribe(data => {
      this.products.set(data);
    });
  }

  viewDetails(id: number){
    this.router.navigate(['/products', id]);
  }

  deleteProduct(id: number){
    this.productService.deleteProduct(id);
    this.loadProducts();
  }

}
