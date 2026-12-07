import { Component, OnInit, inject, signal } from '@angular/core';
import { UserService } from '../service/userService/user-service';
import { User } from '../models/user';

@Component({
  selector: 'app-observable-demo',
  standalone: false,
  templateUrl: './observable-demo.html',
})


export class ObservableDemo {

  userService = inject(UserService);

  users = signal<User[]>([]);

  ngOnInit(){ //OnInit is a tool for running code when the component starts.
    this.userService.getUsers().subscribe(data => {
      console.log(data);
      this.users.set(data);
    });
  }
//This sends the request and says: "when the answer comes, run this code."
}
