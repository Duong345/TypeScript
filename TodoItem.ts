interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
}

let todos: TodoItem[] = [];

let nextId = 1;

function addTodo(task: string): void {
  const newTodo: TodoItem = {
    id: nextId,
    task: task,
    completed: false,
  };

  todos.push(newTodo);
  nextId++;
}

function completeTodo(id: number): void {
  const todo = todos.find((item) => item.id === id);

  if (todo) {
    todo.completed = true;
  } else {
    console.log(`Không tìm thấy công việc với id = ${id}`);
  }
}

function listTodos(): void {
  console.log("Danh sách công việc:");

  if (todos.length === 0) {
    console.log("Danh sách trống");
    return;
  }

  todos.forEach((todo) => {
    const status = todo.completed ? "[x]" : "[ ]";
    console.log(`${status} ${todo.id}. ${todo.task}`);
  });
}
