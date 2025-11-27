import { Component, Input } from '@angular/core';
import { type NewTask } from './new-task/new-task.model';
@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
})
export class TasksComponent {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;
  isAddingTask: boolean = false;
  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary:
        'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary:
        'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
  ];

  onTaskComplete(id: string) {
    this.tasks = this.tasks.filter((i) => i.id !== id);
  }
  onStartTaskAdded() {
    this.isAddingTask = true;
  }
  get selectedTaskUser() {
    return this.tasks.filter((i) => i.userId == this.userId);
  }

  onCancelTask() {
    this.isAddingTask = false;
  }

  handleAddTask(task: NewTask) {
    //et selectedTask = this.tasks.filter((i)=>i.userId == i.userId)
    this.tasks.unshift({
      userId: this.userId,
      title: task.title,
      summary: task.summary,
      dueDate: task.dueDate,
      id: new Date().getTime().toString(),
    });
    this.isAddingTask = false;
  }
}
