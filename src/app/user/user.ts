import { Component, Input, input, computed, signal, Output, EventEmitter, output} from '@angular/core';
import { UserO } from './user.model';
import { Card } from "../ui/card/card";

/*type UserO = {
    id: string;
    name: string;
    avatar: string;
  }*/

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  
  /*
  avatar = input.required<string>();
  name = input.required<string>();

  imagePath = computed(() => {
    return 'assets/users' + this.avatar();
  });
  */

  @Input({required: true}) user!: UserO;
  @Input({required: true}) selected!: boolean;
  //@Output() select = new EventEmitter();
  select = output<string>();

  get imagePath(){
    return 'assets/users/' + this.user.avatar;
  }
  

  onSelectedUser(){
    this.select.emit(this.user.id);
  }
}
