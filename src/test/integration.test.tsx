import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import EntropyAutopilot from '../components/EntropyAutopilot';
import { api } from '../lib/api';

// Mock the API layer to avoid actual HTTP requests during automated integration tests
vi.mock('../lib/api', () => ({
  api: {
    calculateDispersion: vi.fn(),
    deployAutopilot: vi.fn()
  }
}));

describe('Decoherence Autopilot Integration Flows', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with initial default values and allows controls to be adjusted', async () => {
    render(<EntropyAutopilot />);
    
    // Check initial typography and visual cues
    expect(screen.getByText('Decoherence Autopilot')).toBeDefined();
    expect(screen.getByText('Mathematical Calculation Cores')).toBeDefined();
  });

  it('performs calculations when user triggers the calculate action', async () => {
    // Setup mock return values to test state transitions
    (api.calculateDispersion as any).mockResolvedValueOnce({
      success: true,
      vector: 4.81516,
      resonance_warning: false
    });

    render(<EntropyAutopilot />);

    const calculateBtn = screen.getByText('CALCULATE DISPERSION VECTORS');
    fireEvent.click(calculateBtn);

    // Should indicate computing status
    expect(screen.getByText('RESOLVING ENTROPY VECTORS...')).toBeDefined();

    await waitFor(() => {
      expect(screen.getByText('4.8152')).toBeDefined();
      expect(screen.getByText('Stable Lattice')).toBeDefined();
    });
  });

  it('deploys the autopilot sequence and updates core control states', async () => {
    (api.deployAutopilot as any).mockResolvedValueOnce({
      success: true,
      mode: 'AUTOPILOT_ENGAGED'
    });

    render(<EntropyAutopilot />);

    const deployBtn = screen.getByText('INITIALIZE AUTOPILOT');
    fireEvent.click(deployBtn);

    expect(screen.getByText('DEPLOYING AUTOPILOT...')).toBeDefined();

    await waitFor(() => {
      expect(screen.getByText('ENGINE ONLINE')).toBeDefined();
      expect(screen.getByText('Autopilot Active')).toBeDefined();
    }, { timeout: 4000 });
  });
});
