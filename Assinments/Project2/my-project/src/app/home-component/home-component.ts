import { Component } from '@angular/core';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {

  storeName: string = "ElectroShop";
  slogan: string = "Everything You Need in One Place";

}
