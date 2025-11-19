import { Component, inject, input } from '@angular/core';
import { UsersService } from '../users.service';
import {
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterLink,
  RouterOutlet,
  RouterStateSnapshot,
} from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent {
  userId = input.required<string>();
  userName = input.required<string>();
}

export const resolveUserName: ResolveFn<string> = function (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) {
  const userService = inject(UsersService);
  const userName =
    userService.users.find(
      (u) => u.id === activatedRoute.paramMap.get('userId')
    )?.name || '';

  return userName;
};

export const resolveTitle: ResolveFn<string> = function (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) {
  return `${resolveUserName(activatedRoute, routerState)}'s tasks`;
};
