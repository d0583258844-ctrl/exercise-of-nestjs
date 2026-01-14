import { Task } from "./entities/task.entity";



export const taskProviders = [
  {
    provide: 'TASKS_REPOSITORY',
    useValue: Task,
  },
];
