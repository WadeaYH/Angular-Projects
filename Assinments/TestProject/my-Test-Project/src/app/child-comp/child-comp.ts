import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-comp',
  standalone: false,
  styleUrl: './child-comp.css',
  templateUrl: './child-comp.html',
})
export class ChildComp {

  // @Input: the child RECEIVES data from the parent
  @Input() username: string = "";
  @Input() likes: number = 0;

  // @Output + EventEmitter: the child SENDS an event to the parent
  @Output() likeClicked = new EventEmitter<number>();
  @Output() nameChanged = new EventEmitter<string>();

  sendLike(){
    // emit() sends the value to the parent
    this.likeClicked.emit(1);
  }

  sendName(){
    this.nameChanged.emit("Leen");
  }

}
