import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { clearStoredAuth, setStoredAuth } from './services/authStorage';
import * as api from './services/todoApi';

jest.mock('./services/todoApi', () => ({
  API_BASE_URL: 'http://localhost:5000',
  loginUser: jest.fn(),
  getTodos: jest.fn(),
  createTodo: jest.fn(),
  deleteTodo: jest.fn(),
  setUnauthorizedHandler: jest.fn(),
}));

describe('Todo App with JWT Authentication', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.clear();
  });

  test('renders login form when no token is stored', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /sign in to todo manager/i })).toBeInTheDocument();
    expect(api.getTodos).not.toHaveBeenCalled();
  });

  test('validates empty login submission', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(await screen.findByText(/please enter both username and password/i)).toBeInTheDocument();
    expect(api.loginUser).not.toHaveBeenCalled();
  });

  test('logs in, stores token flow, and loads protected todos', async () => {
    api.loginUser.mockImplementationOnce(async (username, password) => {
      setStoredAuth('mock-jwt-token', { id: 'user-1', username, role: 'user' });
      return { token: 'mock-jwt-token', user: { id: 'user-1', username, role: 'user' } };
    });
    api.getTodos.mockResolvedValueOnce([
      { id: 1, title: 'Learn JWT Auth', completed: false },
      { id: 2, title: 'Protect Routes', completed: true },
    ]);

    render(<App />);
    await userEvent.type(screen.getByLabelText('Username'), 'admin');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(api.loginUser).toHaveBeenCalledWith('admin', 'password123');
    expect(await screen.findByText('Learn JWT Auth')).toBeInTheDocument();
    expect(screen.getByText('Protect Routes')).toBeInTheDocument();
    expect(window.localStorage.getItem('skillpilot_jwt_token')).toBe('mock-jwt-token');
  });

  test('shows error message on invalid credentials', async () => {
    api.loginUser.mockRejectedValueOnce({
      response: { data: { message: 'Invalid username or password.' } },
    });

    render(<App />);
    await userEvent.type(screen.getByLabelText('Username'), 'admin');
    await userEvent.type(screen.getByLabelText('Password'), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByText('Invalid username or password.')).toBeInTheDocument();
  });

  test('adds and deletes todos when authenticated', async () => {
    setStoredAuth('stored-token', { id: 'user-1', username: 'admin', role: 'user' });
    api.getTodos.mockResolvedValueOnce([{ id: 10, title: 'Drop task', completed: false }]);
    api.createTodo.mockResolvedValueOnce({ id: 11, title: 'Write tests', completed: false });
    api.deleteTodo.mockResolvedValueOnce(10);

    render(<App />);
    await screen.findByText('Drop task');

    await userEvent.type(screen.getByPlaceholderText('What needs to be done?'), 'Write tests');
    await userEvent.click(screen.getByRole('button', { name: 'Add Todo' }));
    expect(await screen.findByText('Write tests')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Delete Drop task' }));
    await waitFor(() => {
      expect(api.deleteTodo).toHaveBeenCalledWith(10);
      expect(screen.queryByText('Drop task')).not.toBeInTheDocument();
    });
  });

  test('logs out, clears stored token, and returns to login view', async () => {
    setStoredAuth('stored-token', { id: 'user-1', username: 'admin', role: 'user' });
    api.getTodos.mockResolvedValueOnce([]);

    render(<App />);
    await screen.findByText('No todos yet');

    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));
    expect(screen.getByRole('heading', { name: /sign in to todo manager/i })).toBeInTheDocument();
    expect(window.localStorage.getItem('skillpilot_jwt_token')).toBeNull();
    clearStoredAuth();
  });

  test('returns to login view when unauthorized handler is triggered', async () => {
    let registeredHandler;
    api.setUnauthorizedHandler.mockImplementation((handler) => {
      registeredHandler = handler;
    });
    setStoredAuth('expired-token', { id: 'user-1', username: 'admin', role: 'user' });
    api.getTodos.mockResolvedValueOnce([]);

    render(<App />);
    await screen.findByText('No todos yet');

    registeredHandler('Session expired. Please log in again.');
    expect(await screen.findByText('Session expired. Please log in again.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /sign in to todo manager/i })).toBeInTheDocument();
  });
});
