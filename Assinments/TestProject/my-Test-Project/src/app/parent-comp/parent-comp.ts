import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-parent-comp',
  standalone: false,
  styleUrl: './parent-comp.css',
  templateUrl: './parent-comp.html',
})
export class ParentComp {

  // The parent owns the data. The child shows it and asks the parent to change it.
  username = signal("Wadea");
  likes = signal(0);

  message: string = "";

  // Called when the child emits likeClicked
  // $event holds the value the child sent (1)
  addLikes(amount: number){
    this.likes.update(oldValue => oldValue + amount);
    this.message = "Parent got a like from the child";
  }

  // Called when the child emits nameChanged
  changeName(newName: string){
    this.username.set(newName);
    this.message = "Parent changed the name to " + newName;
  }

}
