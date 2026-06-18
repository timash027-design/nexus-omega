import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import GaugeRing from '../components/GaugeRing';

describe('GaugeRing Component', () => {
  it('renders correctly with given value and label', () => {
    render(<GaugeRing value={75.5} label="Core Load" />);
    
    // Verify progress value is formatted and displayed
    expect(screen.getByText('75.5%')).toBeDefined();
    
    // Verify label displays
    expect(screen.getByText('Core Load')).toBeDefined();
  });

  it('calculates circle attributes correctly based on size prop', () => {
    const size = 200;
    const radius = size * 0.4; // 80
    
    const { container } = render(<GaugeRing value={50} label="Memory" size={size} />);
    
    const circles = container.querySelectorAll('circle');
    // First circle should be backring circle
    expect(circles[0].getAttribute('r')).toBe(radius.toString());
    expect(circles[0].getAttribute('cx')).toBe((size/2).toString());
    expect(circles[0].getAttribute('cy')).toBe((size/2).toString());
  });

  it('handles 0% and 100% boundary edge cases without throwing', () => {
    const { rerender } = render(<GaugeRing value={0} label="Min Boundary" />);
    expect(screen.getByText('0.0%')).toBeDefined();

    rerender(<GaugeRing value={100} label="Max Boundary" />);
    expect(screen.getByText('100.0%')).toBeDefined();
  });
});
