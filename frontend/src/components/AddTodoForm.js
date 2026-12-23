import { useState } from 'react';

function AddTodoForm({ onAdd, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setValidationError('Please enter a todo item before adding.');
      return;
    }
    setValidationError('');
    if (await onAdd(trimmed)) setTitle('');
  };

  return (
    <form
      className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:mb-8 sm:p-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <label htmlFor="todo-title" className="mb-2 block text-sm font-semibold text-slate-800">
        Add a new task
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          id="todo-title"
          type="text"
          className="min-h-[46px] min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 transition focus:border-indigo-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700/20 disabled:cursor-not-allowed disabled:opacity-65"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (validationError) setValidationError('');
          }}
          disabled={isSubmitting}
          autoComplete="off"
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? 'todo-title-error' : undefined}
        />
        <button
          type="submit"
          aria-busy={isSubmitting}
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-indigo-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? 'Adding todo...' : 'Add Todo'}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {isSubmitting ? 'Adding your todo item.' : ''}
      </span>
      {validationError && (
        <p id="todo-title-error" className="mt-2.5 text-sm font-medium text-red-700" role="alert">
          {validationError}
        </p>
      )}
    </form>
  );
}

export default AddTodoForm;
