import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';

export interface ProductData {
  name: string;
  price: number;
  inStock: boolean;
}

export interface Product extends ProductData {
  id: string;
}

@Injectable({ providedIn: 'root' })

export class ProductService {
  url = 'https://6b151a5aaa93651fbc362725.mockapi.io/Product';

  // Local json-server (needed for PATCH). Run it with: npm run api
  // url = 'http://127.0.0.1:3000/products';

  constructor(private http: HttpClient) {}

  // GET = read
  getProducts() {
    return this.http.get<Product[]>(this.url);
  }

  // POST = add
  addProduct(product: ProductData) {
    return this.http.post(this.url, product);
  }

  // PUT = replace (send all fields)
  replaceProduct(id: string, product: ProductData) {
    return this.http.put(this.url + '/' + id, product);
  }

  // PATCH = update one part (send only the changed field)
  updateStock(id: string, inStock: boolean) {
    return this.http.patch(this.url + '/' + id, { inStock });
  }

  // DELETE = remove
  deleteProduct(id: string) {
    return this.http.delete(this.url + '/' + id);
  }
}
