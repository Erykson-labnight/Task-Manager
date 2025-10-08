import { Component, Input } from '@angular/core';
import { Task } from "./task/task";
import { Addtask } from "./addtask/addtask";
import { TaskService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  imports: [Task, Addtask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {

  @Input({required: true}) userId!: string;
  @Input({required: true}) idName!: string;
  addinTask= false;
  
  constructor(private tasksService: TaskService){}

  get selectedUserTask() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onAddStartTask(){
    this.addinTask= true;
  }

  onCancelTask(){
    this.addinTask= false;
  }

}
