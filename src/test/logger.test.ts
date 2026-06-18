import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { logger } from '../lib/logger';

describe('Logger Utility', () => {
  let consoleSpy: any;

  beforeEach(() => {
    consoleSpy = {
      debug: vi.spyOn(console, 'debug').mockImplementation(() => {}),
      info: vi.spyOn(console, 'info').mockImplementation(() => {}),
      warn: vi.spyOn(console, 'warn').mockImplementation(() => {}),
      error: vi.spyOn(console, 'error').mockImplementation(() => {}),
    };
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('is a singleton instance', () => {
    expect(logger).toBeDefined();
  });

  it('supports DEBUG log level and outputs correct log format', () => {
    logger.debug('Testing debug message', { meta: 'ok' });
    expect(consoleSpy.debug).toHaveBeenCalled();
    const callArgs = consoleSpy.debug.mock.calls[0][0];
    expect(callArgs).toContain('[DEBUG]');
    expect(callArgs).toContain('Testing debug message');
    expect(callArgs).toContain('{"meta":"ok"}');
  });

  it('supports INFO log level', () => {
    logger.info('Testing info message');
    expect(consoleSpy.info).toHaveBeenCalled();
    const callArgs = consoleSpy.info.mock.calls[0][0];
    expect(callArgs).toContain('[INFO]');
    expect(callArgs).toContain('Testing info message');
  });

  it('supports WARN log level', () => {
    logger.warn('Testing warning');
    expect(consoleSpy.warn).toHaveBeenCalled();
    const callArgs = consoleSpy.warn.mock.calls[0][0];
    expect(callArgs).toContain('[WARN]');
    expect(callArgs).toContain('Testing warning');
  });

  it('supports ERROR log level and handles missing context gracefully', () => {
    logger.error('Critical exception occurred');
    expect(consoleSpy.error).toHaveBeenCalled();
    const callArgs = consoleSpy.error.mock.calls[0][0];
    expect(callArgs).toContain('[ERROR]');
    expect(callArgs).toContain('Critical exception occurred');
  });
});
