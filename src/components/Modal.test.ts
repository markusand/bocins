import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/vue';
import Modal from './Modal.vue';

describe('Modal', () => {
  it('should render dialog element', () => {
    render(Modal, {
      props: { open: true },
      slots: { default: 'Dialog content' },
    });
    expect(screen.getByRole('dialog', { hidden: true })).toBeInTheDocument();
  });

  it('should show close button when closeable', () => {
    render(Modal, {
      props: { open: true, closeable: true },
      slots: { default: 'Content' },
    });
    expect(screen.getByLabelText('Close')).toBeInTheDocument();
  });

  it('should not show close button by default', () => {
    render(Modal, {
      props: { open: true },
      slots: { default: 'Content' },
    });
    expect(screen.queryByLabelText('Close')).not.toBeInTheDocument();
  });

  // Regression #8: immediate watcher ran before the dialog ref existed
  it('should open the dialog when mounted with open=true', () => {
    const { emitted } = render(Modal, { props: { open: true } });
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('open');
    expect(emitted()).toHaveProperty('open');
  });

  it('should not emit close when mounted with open=false', () => {
    const { emitted } = render(Modal, { props: { open: false } });
    expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('open');
    expect(emitted()).not.toHaveProperty('close');
  });
});
