import { InjectionToken, Provider } from '@angular/core';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

type TaskStatusOptions = {
  value: 'open' | 'in-progress' | 'done';
  taskStatus: TaskStatus;
  label: string;
}[];

export const TASK_STATUS_OPTIONS = new InjectionToken<TaskStatusOptions>(
  'task-status-option'
);

export const TaskStatusOptions: TaskStatusOptions = [
  {
    value: 'open',
    label: 'Open',
    taskStatus: 'OPEN',
  },
  {
    value: 'in-progress',
    label: 'In-Progress',
    taskStatus: 'IN_PROGRESS',
  },
  {
    value: 'done',
    label: 'Completed',
    taskStatus: 'DONE',
  },
];

export const taskStatusOptionsProvider: Provider = {
  provide: TASK_STATUS_OPTIONS,
  useValue: TaskStatusOptions,
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
