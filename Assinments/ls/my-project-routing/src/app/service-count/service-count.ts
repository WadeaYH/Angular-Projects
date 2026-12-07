import { Component, inject } from '@angular/core';
import { ProductService } from '../service/productService/product-service';

@Component({
  selector: 'app-service-count',
  standalone: false,
  templateUrl: './service-count.html',
})
export class ServiceCount {

  productService = inject(ProductService);

  count = this.productService.getCount();

  total = this.productService.getTotalPrice();

}
