import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
})
export class Login {

  constructor(private router: Router){}

  login(){
    this.router.navigate(['/home']);
  }

  openProduct(){
    this.router.navigate(['/products', 3]);
  }

}
