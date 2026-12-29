import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from '../components/Button';

describe('Button', () => {
  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Save</Button>);

    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled and shows the loading text while loading', () => {
    render(
      <Button isLoading loadingText="Saving…">
        Save
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled();
  });
});