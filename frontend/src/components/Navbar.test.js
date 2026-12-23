import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';

test('toggles mobile menu, updates filter selection, and triggers logout', async () => {
  const onFilterChange = jest.fn();
  const onLogout = jest.fn();
  const counts = { all: 2, active: 1, completed: 1 };

  render(
    <Navbar
      activeFilter="all"
      onFilterChange={onFilterChange}
      counts={counts}
      user={{ username: 'admin' }}
      onLogout={onLogout}
    />
  );

  const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');

  const mobileNav = screen.getByRole('navigation', { name: 'Mobile task filters' });
  await userEvent.click(within(mobileNav).getByRole('button', { name: /Completed/i }));

  expect(onFilterChange).toHaveBeenCalledWith('completed');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await userEvent.click(toggle);
  await userEvent.click(within(screen.getByRole('navigation', { name: 'Mobile task filters' })).getByRole('button', { name: 'Log out' }));
  expect(onLogout).toHaveBeenCalledTimes(1);
});
