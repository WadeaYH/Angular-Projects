import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent implements OnInit {

  storeName: string = "ElectroShop";
  slogan: string = "Everything You Need in One Place";

  productService = inject(ProductService);

  featured = signal<Product[]>([]);
  total = signal(0);
  available = signal(0);

  ngOnInit(){
    this.featured.set(this.productService.getProducts().slice(0, 3));

    this.productService.getProductCount().subscribe(count => {
      this.total.set(count.total);
      this.available.set(count.available);
    });
  }

}
