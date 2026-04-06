export class TodoDto {
  constructor(todo, description, isCompleted, userId = null) {
    this.todo = todo;
    this.description = description;
    this.isCompleted = isCompleted;
    this.userId = userId;
  }
}
