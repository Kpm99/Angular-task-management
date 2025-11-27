import { Component } from '@angular/core';

import { DUMMY_USERS } from './dummy-users';


@Component({
  selector: 'app-root',
  standalone:false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  users = DUMMY_USERS;
  tasksAdded = false;
  name?: string;
  selectedUserId = '';
  onSelectedClicked(id: string) {
    console.log('Selected user with id ' + id);
    this.selectedUserId = id;
    this.name = this.users.filter((i) => i.id == id)[0].name;
  }

  title = 'first-angular-app';
}
