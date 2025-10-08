import { Component, Input, inject } from '@angular/core';
import { TaskO } from './task.model';
import { Card } from "../../ui/card/card";
import { DatePipe } from '@angular/common';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
  @Input({required: true}) taskI!: TaskO;
  private taskService= inject(TaskService);

  onCompleteTask(){
    this.taskService.removeTask(this.taskI.id);
  }
}
