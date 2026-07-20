import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';

@Injectable()
export class LoggerService implements NestLoggerService {
  private formatMessage(level: string, message: unknown, context?: string) {
    const logObject = {
      timestamp: new Date().toISOString(),
      level,
      context: context || 'Application',
      message:
        typeof message === 'object' && message !== null
          ? message
          : { text: String(message) },
    };
    return JSON.stringify(logObject);
  }

  log(message: unknown, context?: string) {
    console.log(this.formatMessage('INFO', message, context));
  }

  error(message: unknown, trace?: string, context?: string) {
    const logObject = {
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      context: context || 'Application',
      message:
        typeof message === 'object' && message !== null
          ? message
          : { text: String(message) },
      trace,
    };
    console.error(JSON.stringify(logObject));
  }

  warn(message: unknown, context?: string) {
    console.warn(this.formatMessage('WARN', message, context));
  }

  debug(message: unknown, context?: string) {
    console.debug(this.formatMessage('DEBUG', message, context));
  }

  verbose(message: unknown, context?: string) {
    console.log(this.formatMessage('VERBOSE', message, context));
  }
}
