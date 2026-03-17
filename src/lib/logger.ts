/* Simple logger that can be swapped out later if needed. */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const PREFIX = '[MultiBank]';

function log(level: LogLevel, message: string, meta?: unknown) {
  console[level](`${PREFIX} ${message}`, meta ?? '');
}

export const logger = {
  debug: (message: string, meta?: unknown) => log('debug', message, meta),
  info: (message: string, meta?: unknown) => log('info', message, meta),
  warn: (message: string, meta?: unknown) => log('warn', message, meta),
  error: (message: string, meta?: unknown) => log('error', message, meta),
};

