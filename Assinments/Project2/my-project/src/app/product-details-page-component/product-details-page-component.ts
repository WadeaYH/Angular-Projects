import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductItem, productsData } from '../product-data';

@Component({
  selector: 'app-product-details-page-component',
  standalone: false,
  styleUrl: './product-details-page-component.css',
  templateUrl: './product-details-page-component.html',
})
export class ProductDetailsPageComponent {

  id: number = 0;

  found: boolean = false;

  product: ProductItem = {id: 0, name: "", price: 0, category: "", isAvailable: false, discount: 0, image: ""};

  constructor(private route: ActivatedRoute){
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    for(let i = 0; i < productsData.length; i++){
      if(productsData[i].id == this.id){
        this.product = productsData[i];
        this.found = true;
      }
    }
  }

}
