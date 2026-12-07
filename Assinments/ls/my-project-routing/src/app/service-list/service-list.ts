import { Component, inject } from '@angular/core';
import { ProductService } from '../service/productService/product-service';

@Component({
  selector: 'app-service-list',
  standalone: false,
  templateUrl: './service-list.html',
})
export class ServiceList {


  /*
  Angular can only hand out services while 
  it is creating the component. 
  Inject it once at the top, then use it in your methods:
  */


  productService = inject(ProductService); //new ProductService() ❌

  products = this.productService.getProducts();

}
