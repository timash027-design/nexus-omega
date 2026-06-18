import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import EntropyAutopilot from '../components/EntropyAutopilot';
import { api } from '../lib/api';

vi.mock('../lib/api', () => ({
  api: {
    calculateDispersion: vi.fn(),
    deployAutopilot: vi.fn()
  }
}));

describe('E2E Critical Flow Simulation: Entropy Autopilot', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('runs complete lifecycle: adjust wave energy -> solve vectors -> deploy system -> verify logging feedback', async () => {
    // 1. Mock API calls representing successful network handshake
    (api.calculateDispersion as any).mockResolvedValueOnce({
      success: true,
      vector: 6.2704,
      resonance_warning: false
    });

    (api.deployAutopilot as any).mockResolvedValueOnce({
      success: true,
      mode: 'AUTOPILOT_ENGAGED'
    });

    // 2. Render view
    render(<EntropyAutopilot />);

    // 3. User landing page confirmation
    expect(screen.getByText('Decoherence Autopilot')).toBeDefined();
    expect(screen.getByText('Standby Mode')).toBeDefined();

    // 4. Adjust Sliders & settings configurations
    const sliders = screen.getAllByRole('slider');
    expect(sliders.length).toBe(2);

    // Change wave energy density slider
    fireEvent.change(sliders[0], { target: { value: '35.5' } });
    
    // Change kinetic tensor Stability offset slider
    fireEvent.change(sliders[1], { target: { value: '0.15' } });

    // 5. User clicks CALCULATE DISPERSION VECTORS
    const calculateBtn = screen.getByText('CALCULATE DISPERSION VECTORS');
    fireEvent.click(calculateBtn);

    // Verify loading state is shown
    expect(screen.getByText('RESOLVING ENTROPY VECTORS...')).toBeDefined();

    // Wait for the calculation results to register and draw appropriately
    await waitFor(() => {
      expect(screen.getByText('6.2704')).toBeDefined();
      expect(screen.getByText('Stable Lattice')).toBeDefined();
    });

    // 6. User initiates full deployment
    const deployBtn = screen.getByText('INITIALIZE AUTOPILOT');
    fireEvent.click(deployBtn);

    // Verify startup sequences are active
    expect(screen.getByText('DEPLOYING AUTOPILOT...')).toBeDefined();

    // Wait for systems to go live successfully
    await waitFor(() => {
      expect(screen.getByText('ENGINE ONLINE')).toBeDefined();
      expect(screen.getByText('Autopilot Active')).toBeDefined();
    }, { timeout: 4000 });

    // 7. Verify simulation event logs are emitted and visible
    expect(screen.getAllByText(/ONLINE/i).length).toBeGreaterThan(0);
  });
});
