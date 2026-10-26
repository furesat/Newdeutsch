import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Buildings } from '../ui/Buildings';
import { cell, center } from '../ui/format';

describe('Estate Wars presentation geometry and miniature counts', () => {
  it.each([0, 1, 2, 3, 4, 5])('renders existing house value %i without inventing buildings', houses => {
    const { container } = render(<Buildings p={{ owner: 0, mortgaged: false, houses }} />);
    expect(container.querySelectorAll('svg')).toHaveLength(houses === 5 ? 1 : houses);
    expect(container.querySelectorAll('.ew-building-hotel')).toHaveLength(houses === 5 ? 1 : 0);
  });

  it.each([294, 376, 720])('accounts for grid border and gutters at %ipx', size => {
    const unit = (size - 14) / 12.8;
    for (let index = 0; index < 40; index++) {
      const { row, col } = cell(index);
      const axis = (track: number) => 2 + (track === 1 ? .95 : track === 11 ? 11.85 : 1.9 + track - 2 + .5) * unit + track - 1;
      const point = center(index, size);
      expect(point.x * size).toBeCloseTo(axis(col));
      expect(point.y * size).toBeCloseTo(axis(row));
    }
  });
});
