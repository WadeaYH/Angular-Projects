import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-add-product-component',
  standalone: false,
  styleUrl: './add-product-component.css',
  templateUrl: './add-product-component.html',
})
export class AddProductComponent {

  productService = inject(ProductService);

  router = inject(Router);

  name: string = "";
  description: string = "";
  price: number = 0;
  category: string = "Electronics";
  image: string = "";
  isAvailable: boolean = true;
  discount: number = 0;

  errorMessage = signal("");

  getNewId(){
    let products = this.productService.getProducts();
    let maxId = 0;
    for(let i = 0; i < products.length; i++){
      if(products[i].id > maxId){
        maxId = products[i].id;
      }
    }
    return maxId + 1;
  }

  addProduct(){
    if(this.name == ""){
      this.errorMessage.set("Please enter the product name.");
      return;
    }

    let imageUrl = this.image;
    if(imageUrl == ""){
      imageUrl = "https://placehold.co/150x150?text=" + this.name;
    }

    let newProduct: Product = {
      id: this.getNewId(),
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      image: imageUrl,
      isAvailable: this.isAvailable,
      discount: this.discount
    };

    this.productService.addProduct(newProduct);

    this.router.navigate(['/products']);
  }

}
