import { Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product';


// In modern Angular, the @Injectable decorator is used to 
// define a service that can be injected 
// into other components or services. 
// However, in this code snippet, the @Injectable decorator is 
// commented out, and instead, the @Service decorator is used. 
// The @Service decorator is not a standard Angular decorator and 
// may be part of a custom implementation or library. 
// and this is called singleton service, which means that 
// only one instance of the service is created and shared across 
// the application.

// @Injectable({
//   providedIn: 'root'
// })


/*
Two more facts:

Angular creates the service only when someone first asks for it, 
not when the app starts. 
Because it's one shared object, 
a change made through the service by one component is visible to all the others. 
The topic Sharing Data between Components using Services builds on exactly this.
 */

@Service() //decorator not Annotation
export class ProductService {

    constructor(){
        console.log("ProductService created ✅");
    }

    products: Product[] = [
    { id: 1, name: "Laptop", price: 850 },
    { id: 2, name: "Smartphone", price: 450 },
    { id: 3, name: "Headphones", price: 120 },
    ];

    getProducts(): Product[]{
        return this.products;
    }

    getCount(){
        return this.products.length;
    }

    getTotalPrice(){
        let total = 0;
        for(let i = 0; i < this.products.length; i++){
            total = total + this.products[i].price;
        }
        return total;
    }

}
