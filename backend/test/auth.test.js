import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, beforeEach, describe, it } from 'node:test';
import jwt from 'jsonwebtoken';
import app from '../src/app.js';
import { config } from '../src/config.js';
import { resetTodos } from '../src/data/todoStore.js';

let server;
let baseUrl;

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const data = await response.json();
  return { status: response.status, data };
}

async function loginAndGetToken() {
  const res = await request('/login', {
    method: 'POST',
    body: JSON.stringify({
      username: config.staticUser.username,
      password: config.staticUser.password,
    }),
  });
  assert.equal(res.status, 200);
  assert.ok(res.data.token);
  return res.data.token;
}

before(async () => {
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

beforeEach(() => {
  resetTodos();
});

describe('SkillPilot Day 11 JWT Auth & Protected Todo API', () => {
  it('GET /health is publicly accessible', async () => {
    const res = await request('/health');
    assert.equal(res.status, 200);
    assert.deepEqual(res.data, { status: 'ok' });
  });

  it('POST /login returns 400 when credentials are missing', async () => {
    const res = await request('/login', {
      method: 'POST',
      body: JSON.stringify({ username: '' }),
    });
    assert.equal(res.status, 400);
  });

  it('POST /login returns 401 for invalid credentials', async () => {
    const res = await request('/login', {
      method: 'POST',
      body: JSON.stringify({
        username: config.staticUser.username,
        password: 'wrong-password',
      }),
    });
    assert.equal(res.status, 401);
    assert.match(res.data.message, /invalid/i);
  });

  it('POST /login validates static user and returns a signed JWT token', async () => {
    const res = await request('/login', {
      method: 'POST',
      body: JSON.stringify({
        username: config.staticUser.username,
        password: config.staticUser.password,
      }),
    });
    assert.equal(res.status, 200);
    assert.equal(typeof res.data.token, 'string');
    assert.equal(res.data.user.username, config.staticUser.username);

    const decoded = jwt.verify(res.data.token, config.jwtSecret);
    assert.equal(decoded.username, config.staticUser.username);
  });

  it('rejects unauthenticated GET, POST, and DELETE /todos with 401', async () => {
    const getRes = await request('/todos');
    assert.equal(getRes.status, 401);

    const postRes = await request('/todos', {
      method: 'POST',
      body: JSON.stringify({ title: 'Blocked task' }),
    });
    assert.equal(postRes.status, 401);

    const deleteRes = await request('/todos/1', { method: 'DELETE' });
    assert.equal(deleteRes.status, 401);
  });

  it('rejects malformed, invalid, and expired JWT tokens with 401', async () => {
    const malformed = await request('/todos', {
      headers: { Authorization: 'Basic abc123' },
    });
    assert.equal(malformed.status, 401);

    const invalid = await request('/todos', {
      headers: { Authorization: 'Bearer not-a-valid-token' },
    });
    assert.equal(invalid.status, 401);
    assert.match(invalid.data.message, /invalid/i);

    const expiredToken = jwt.sign(
      { sub: 'user-1', username: 'admin', role: 'user' },
      config.jwtSecret,
      { expiresIn: -10 }
    );
    const expired = await request('/todos', {
      headers: { Authorization: `Bearer ${expiredToken}` },
    });
    assert.equal(expired.status, 401);
    assert.match(expired.data.message, /expired/i);
  });

  it('allows authenticated GET, POST, and DELETE /todos operations', async () => {
    const token = await loginAndGetToken();
    const authHeaders = { Authorization: `Bearer ${token}` };

    const listRes = await request('/todos', { headers: authHeaders });
    assert.equal(listRes.status, 200);
    assert.equal(listRes.data.todos.length, 2);

    const emptyPost = await request('/todos', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ title: '   ' }),
    });
    assert.equal(emptyPost.status, 400);

    const createRes = await request('/todos', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ title: 'Verify JWT flow end to end' }),
    });
    assert.equal(createRes.status, 201);
    assert.equal(createRes.data.todo.title, 'Verify JWT flow end to end');
    assert.equal(createRes.data.todo.createdBy, config.staticUser.username);

    const createdId = createRes.data.todo.id;

    const deleteRes = await request(`/todos/${createdId}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    assert.equal(deleteRes.status, 200);
    assert.equal(deleteRes.data.id, createdId);

    const missingDelete = await request('/todos/9999', {
      method: 'DELETE',
      headers: authHeaders,
    });
    assert.equal(missingDelete.status, 404);
  });
});
