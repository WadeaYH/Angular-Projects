import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
})
export class ProductDetails {

  id = 0;

  constructor(private route: ActivatedRoute, private router: Router){

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // this.route.paramMap.subscribe(params => {
    // this.id = Number(params.get('id'));
    // });

  }

  goBack(){
    this.router.navigate(['/products']);
  }

}
