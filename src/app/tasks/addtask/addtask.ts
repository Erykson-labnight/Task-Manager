import { Component, EventEmitter, Output, signal, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type newTaskAdded } from '../task/task.model';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-addtask',
  imports: [FormsModule],
  templateUrl: './addtask.html',
  styleUrl: './addtask.css'
})
export class Addtask {
  @Input({required: true}) userId!: string
  @Output() cancel= new EventEmitter();

  enteredTitle= '';
  enteredSummary= '';
  enteredDate= '';
  private taskService= inject(TaskService)

  onCancel(){
    this.cancel.emit();
  }

  onSubmit(){
    this.taskService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate,
    }, this.userId
  );
  this.cancel.emit();
  }
}
