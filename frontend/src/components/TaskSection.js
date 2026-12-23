import TodoList from './TodoList';
import { FILTER_LABELS } from '../utils/todoUtils';

function TaskSection({ loading, todos, totalCount, activeFilter, onDelete, deletingId }) {
  return (
    <section aria-labelledby="task-list-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="task-list-heading" className="text-lg font-bold text-slate-900">
          {FILTER_LABELS[activeFilter]}
        </h2>
        <span
          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 sm:text-sm"
          aria-live="polite"
        >
          {todos.length} {todos.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {loading ? (
        <div
          className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/80 px-4 py-12 text-sm text-slate-700"
          role="status"
        >
          <span
            className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-700"
            aria-hidden="true"
          />
          <span>Loading todos...</span>
        </div>
      ) : (
        <TodoList
          todos={todos}
          totalCount={totalCount}
          activeFilter={activeFilter}
          onDelete={onDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default TaskSection;
