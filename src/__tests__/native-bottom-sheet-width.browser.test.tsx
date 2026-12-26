// Real-browser test (Chromium): the bottom sheet fills the screen below `sm`.
// jsdom computes no layout. The size cap (`max-w-*`) used to survive on phones,
// so a `sm` sheet stopped at 384px, stuck to the left, on any wider phone.
import { render, screen } from '@testing-library/react';
import { afterAll, describe, it, expect } from 'vitest';
import { page } from 'vitest/browser';
import { Modal } from '../Modal';

const settled = (el: Element) => Promise.all(el.getAnimations().map((a) => a.finished));

async function measure(size: 'sm' | 'md' | 'lg' | 'xl', width: number, className?: string) {
  await page.viewport(width, 800);
  render(
    <Modal open onClose={() => {}} title="Title" size={size} placement="bottom-sheet" className={className}>
      body
    </Modal>,
  );
  const dialog = await screen.findByRole('dialog');
  await settled(dialog);
  return dialog.getBoundingClientRect();
}

afterAll(() => page.viewport(414, 896));

describe('Modal bottom-sheet width', () => {
  // 390 and 430 are current phone widths; 639 is the last one below `sm`.
  it.each([
    ['sm', 390],
    ['sm', 430],
    ['sm', 639],
    ['md', 600],
  ] as const)('size="%s" fills a %ipx screen, on the bottom edge', async (size, width) => {
    const box = await measure(size, width);
    expect(Math.round(box.left)).toBe(0);
    expect(Math.round(box.width)).toBe(width);
    expect(Math.round(box.bottom)).toBe(800);
  });

  it('also fills the screen when the consumer caps it with className', async () => {
    const box = await measure('md', 430, 'max-w-sm');
    expect(Math.round(box.width)).toBe(430);
  });

  it('keeps its size cap, centred, from sm up', async () => {
    const box = await measure('sm', 800);
    expect(Math.round(box.width)).toBe(384);
    expect(Math.round(box.left)).toBe(208);
  });
});
