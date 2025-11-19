import { Component, computed, inject, input, Signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';
import {
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterLink,
  RouterStateSnapshot,
} from '@angular/router';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, RouterLink],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  userId = input.required<string>();
  order = input<'asc' | 'desc'>('asc');
  userTasks = input.required<Task[]>();
}

export const resolveUserTasks: ResolveFn<Task[]> = function (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) {
  const tasksService = inject(TasksService);

  const userTasks: Task[] = tasksService
    .allTasks()
    .filter((task) => task.userId === activatedRoute.paramMap.get('userId'))
    .sort((a, b) =>
      activatedRoute.queryParamMap.get('order') === 'asc'
        ? a.id > b.id
          ? 1
          : -1
        : a.id > b.id
        ? -1
        : 1
    );

  return userTasks;
};
