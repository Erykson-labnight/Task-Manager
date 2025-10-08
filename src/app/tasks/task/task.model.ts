export type TaskO = {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string
}

export interface newTaskAdded {
  title: string; 
  summary: string; 
  date: string
}