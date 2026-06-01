type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levels: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const currentLevel: LogLevel = (process.env.LOG_LEVEL as LogLevel) || 'info';

function timestamp(): string {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}

function serialize(data: unknown): string {
  if (data instanceof Error) {
    return `${data.name}: ${data.message}${data.stack ? `\n${data.stack}` : ''}`;
  }
  if (typeof data === 'object' && data !== null) {
    try {
      return JSON.stringify(data, null, 0);
    } catch {
      return String(data);
    }
  }
  return String(data);
}

function shouldLog(level: LogLevel): boolean {
  return levels[level] >= levels[currentLevel];
}

export function log(level: LogLevel, prefix: string, message: string, data?: unknown): void {
  if (!shouldLog(level)) return;
  const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
  const parts = [`[${timestamp()}]`, `[${prefix}]`, message];
  if (data !== undefined) {
    parts.push('—', serialize(data));
  }
  fn(parts.join(' '));
}

export const logger = {
  debug: (prefix: string, msg: string, data?: unknown) => log('debug', prefix, msg, data),
  info: (prefix: string, msg: string, data?: unknown) => log('info', prefix, msg, data),
  warn: (prefix: string, msg: string, data?: unknown) => log('warn', prefix, msg, data),
  error: (prefix: string, msg: string, data?: unknown) => log('error', prefix, msg, data),
};
