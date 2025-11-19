export interface NewTask {
  title: string;
  summary: string;
  date: string;
}

export interface Task extends NewTask {
  id: string;
  userId: string;
}
