import { useCallback, useEffect, useMemo, useState } from 'react';
import AddTodoForm from './components/AddTodoForm';
import AppFooter from './components/AppFooter';
import ErrorBanner from './components/ErrorBanner';
import LoginForm from './components/LoginForm';
import Navbar from './components/Navbar';
import SummaryStats from './components/SummaryStats';
import TaskSection from './components/TaskSection';
import { clearStoredAuth, getStoredToken, getStoredUser } from './services/authStorage';
import {
  API_BASE_URL,
  createTodo,
  deleteTodo,
  getTodos,
  loginUser,
  setUnauthorizedHandler,
} from './services/todoApi';
import { filterTodos, getErrorMessage, getTaskCounts } from './utils/todoUtils';

function App() {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser() || (getStoredToken() ? { username: 'user' } : null));
  const [loginError, setLoginError] = useState('');
  const [sessionMessage, setSessionMessage] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [todos, setTodos] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const handleSessionExpired = useCallback((message) => {
    setToken('');
    setUser(null);
    setTodos([]);
    setError('');
    setSessionMessage(message || 'Session expired. Please sign in again.');
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(handleSessionExpired);
    return () => setUnauthorizedHandler(null);
  }, [handleSessionExpired]);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setTodos(await getTodos());
    } catch (err) {
      if (err.response?.status !== 401) {
        setError(getErrorMessage(err, 'Failed to load todos.', API_BASE_URL));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadTodos();
    }
  }, [token, loadTodos]);

  const handleLogin = async (username, password) => {
    setIsLoggingIn(true);
    setLoginError('');
    setSessionMessage('');
    try {
      const auth = await loginUser(username, password);
      setToken(auth.token);
      setUser(auth.user || { username });
    } catch (err) {
      setLoginError(getErrorMessage(err, 'Invalid username or password.', API_BASE_URL));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    clearStoredAuth();
    setToken('');
    setUser(null);
    setTodos([]);
    setError('');
    setLoginError('');
    setSessionMessage('');
  };

  const counts = useMemo(() => getTaskCounts(todos), [todos]);
  const filteredTodos = useMemo(() => filterTodos(todos, activeFilter), [todos, activeFilter]);

  const handleAddTodo = async (title) => {
    setIsSubmitting(true);
    setError('');
    try {
      const created = await createTodo(title);
      setTodos((prev) => [...prev, created]);
      return true;
    } catch (err) {
      if (err.response?.status !== 401) {
        setError(getErrorMessage(err, 'Failed to add todo.', API_BASE_URL));
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTodo = async (id) => {
    setDeletingId(id);
    setError('');
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      if (err.response?.status !== 401) {
        setError(getErrorMessage(err, 'Failed to delete todo.', API_BASE_URL));
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-indigo-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
        user={token ? user : null}
        onLogout={handleLogout}
      />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {!token ? (
          <LoginForm
            onLogin={handleLogin}
            isSubmitting={isLoggingIn}
            error={loginError}
            sessionMessage={sessionMessage}
          />
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Your Tasks</h1>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                  JWT-protected workspace for mobile, tablet, and desktop.
                </p>
              </div>
              <SummaryStats counts={counts} />
            </div>

            <AddTodoForm onAdd={handleAddTodo} isSubmitting={isSubmitting} />
            <ErrorBanner message={error} onRetry={loadTodos} disabled={loading} />
            <TaskSection
              loading={loading}
              todos={filteredTodos}
              totalCount={todos.length}
              activeFilter={activeFilter}
              onDelete={handleDeleteTodo}
              deletingId={deletingId}
            />
          </>
        )}
      </main>

      <AppFooter apiUrl={API_BASE_URL} />
    </div>
  );
}

export default App;
