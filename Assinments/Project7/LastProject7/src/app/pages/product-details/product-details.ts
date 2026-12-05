import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({ selector: 'app-product-details', standalone: false, templateUrl: './product-details.html' })
export class ProductDetails implements OnInit, OnDestroy {
  product = signal<Product | undefined>(undefined);
  private routeSubscription?: Subscription;

  constructor(private route: ActivatedRoute, public productService: ProductService) {}

  ngOnInit(): void {
    // Subscribe so the product also updates when only the route ID changes.
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.product.set(this.productService.getProductById(id));
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
}
