let nextId = 3;

function createSeedTodos() {
  return [
    {
      id: 1,
      title: 'Review JWT authentication middleware',
      completed: true,
      createdBy: 'admin',
      createdAt: '2026-01-01T09:00:00.000Z',
    },
    {
      id: 2,
      title: 'Test protected GET, POST, and DELETE /todos routes',
      completed: false,
      createdBy: 'admin',
      createdAt: '2026-01-01T09:15:00.000Z',
    },
  ];
}

let todos = createSeedTodos();

export function listTodos() {
  return todos;
}

export function addTodo({ title, completed = false, createdBy = 'admin' }) {
  const newTodo = {
    id: nextId++,
    title,
    completed: Boolean(completed),
    createdBy,
    createdAt: new Date().toISOString(),
  };
  todos = [...todos, newTodo];
  return newTodo;
}

export function deleteTodoById(id) {
  const numericId = Number(id);
  const index = todos.findIndex((todo) => todo.id === numericId || String(todo.id) === String(id));
  if (index === -1) {
    return null;
  }
  const [removed] = todos.splice(index, 1);
  return removed;
}

export function resetTodos() {
  nextId = 3;
  todos = createSeedTodos();
}
