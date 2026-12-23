import TodoItem from './TodoItem';

function TodoList({ todos, totalCount, activeFilter, onDelete, deletingId }) {
  if (todos.length === 0) {
    const filtered = totalCount > 0 && activeFilter !== 'all';
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-5 py-10 text-center sm:px-8 sm:py-12">
        <p className="text-base font-semibold text-slate-800">
          {filtered ? `No ${activeFilter} tasks` : 'No todos yet'}
        </p>
        <p className="mt-1.5 text-sm text-slate-600">
          {filtered
            ? 'Switch filter tabs in the navigation bar to view your other tasks.'
            : 'Add your first task using the form above.'}
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5" aria-label="Todo list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} isDeleting={deletingId === todo.id} />
      ))}
    </ul>
  );
}

export default TodoList;
