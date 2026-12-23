import { clearStoredAuth, getStoredToken, setStoredAuth } from './authStorage';
import { apiClient } from './todoApi';

describe('todoApi JWT header interceptor', () => {
  beforeEach(() => {
    clearStoredAuth();
  });

  test('includes Authorization Bearer header when token is stored', async () => {
    setStoredAuth('test-jwt-123', { username: 'admin' });
    expect(getStoredToken()).toBe('test-jwt-123');

    const interceptor = apiClient.interceptors.request.handlers[0].fulfilled;
    const config = await interceptor({ headers: {} });
    expect(config.headers.Authorization).toBe('Bearer test-jwt-123');
  });

  test('omits Authorization header when no token is stored', async () => {
    const interceptor = apiClient.interceptors.request.handlers[0].fulfilled;
    const config = await interceptor({ headers: {} });
    expect(config.headers.Authorization).toBeUndefined();
  });
});
