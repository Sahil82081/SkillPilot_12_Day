function TodoItem({ todo, onDelete, isDeleting }) {
  const label = todo.title ?? todo.text ?? todo.task ?? 'Untitled todo';
  const done = Boolean(todo.completed);

  return (
    <li className="flex flex-row items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md md:h-full md:flex-col md:items-stretch md:justify-between md:gap-4 md:p-5">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${done ? 'bg-emerald-600' : 'bg-indigo-600'}`} aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className={`break-words text-sm font-medium leading-snug sm:text-base ${done ? 'text-slate-600 line-through' : 'text-slate-900'}`}>
            {label}
          </span>
          <span className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${done ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-indigo-200 bg-indigo-50 text-indigo-800'}`}>
            {done ? 'Done' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end md:border-t md:border-slate-100 md:pt-3">
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          disabled={isDeleting}
          aria-busy={isDeleting}
          aria-label={`Delete ${label}`}
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800 transition hover:border-red-300 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
