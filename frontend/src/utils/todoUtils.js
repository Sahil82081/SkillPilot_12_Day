export const FILTER_LABELS = {
  all: 'All Tasks',
  active: 'Active Tasks',
  completed: 'Completed Tasks',
};

export function getErrorMessage(err, fallback, apiUrl) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.response?.data?.error) return err.response.data.error;
  if (err.code === 'ECONNABORTED') return 'Request timed out. Verify the Todo API is running.';
  if (err.request && !err.response) return `Unable to reach the Todo API at ${apiUrl}.`;
  return fallback;
}

export function getTaskCounts(todos) {
  const completed = todos.filter((t) => Boolean(t.completed)).length;
  return { all: todos.length, active: todos.length - completed, completed };
}

export function filterTodos(todos, activeFilter) {
  if (activeFilter === 'active') return todos.filter((t) => !t.completed);
  if (activeFilter === 'completed') return todos.filter((t) => Boolean(t.completed));
  return todos;
}
