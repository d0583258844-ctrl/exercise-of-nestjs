import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { enumtask } from 'src/enum/objectenum';

@Injectable()
export class TasksService {
  constructor(
    @Inject('TASKS_REPOSITORY')
    private tasksRepository: typeof Task,
  ) {}

  async findAll(): Promise<Task[]> {
    return await this.tasksRepository.findAll<Task>();
  }

  async create(createTaskDto: CreateTaskDto) {
    return await this.tasksRepository.create({ ...createTaskDto });
  }

  async findOne(id: number): Promise<Task | null> {
    const data = await this.tasksRepository.findOne<Task>({
      where: { id: id },
    });
    if (!data) {
      throw new NotFoundException({ message: 'Task not found' });
    }
    return data;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    await this.tasksRepository.update(updateTaskDto, { where: { id: id } });
    return { message: 'Task updated successfully' };
  }

  async updateStatus(id: number, updateTaskDto: UpdateTaskDto) {
    await this.tasksRepository.update(updateTaskDto, { where: { id: id } });
    return { message: 'Task updated successfully' };
  }

  async remove(id: number) {
    const data = await this.tasksRepository.findOne<Task>({
      where: { id: id },
    });
    if (!data) {
      throw new NotFoundException({ message: `Task id ${id} not found ` });
    }
    await this.tasksRepository.destroy({ where: { id: id } });
    return { message: `Task id ${id} deleted successfully` };
  }
}
