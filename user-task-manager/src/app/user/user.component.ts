import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type User } from './user.model';
import { CardComponent } from '../shared/card/card.component';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({ required: true }) user!: User;
  @Input({ required: true }) isSelected!: boolean;

  @Output() select = new EventEmitter<string>();

  get userAvatar() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}

// export class UserComponent {
//   avatar = input.required<string>();
//   name = input.required<string>();

//   userAvatar = computed(() => 'assets/users/' + this.avatar);

//   onSelectUser() {}
// }

// export class UserComponent {
//   selectedUser = signal(DUMMY_USERS[randomIndex]);
//   userAvatar = computed(() => 'assets/users/' + this.selectedUser().avatar);

//   onSelectUser() {
//     const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
//     this.selectedUser.set(DUMMY_USERS[randomIndex]);
//   }
// }
