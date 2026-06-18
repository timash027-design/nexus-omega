export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  CRITICAL = 'CRITICAL',
  SUCCESS = 'SUCCESS'
}

export enum LogChannel {
  AUTH = 'AUTH',
  API_REQUEST = 'API_REQUEST',
  DATA_PROCESSING = 'DATA_PROCESSING',
  SYSTEM_EVO = 'SYSTEM_EVO',
  GENERAL = 'GENERAL'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  channel: LogChannel;
  message: string;
  context?: any;
  stack?: string;
}

class Logger {
  private static instance: Logger;
  private logsHistory: LogEntry[] = [];
  private readonly maxHistorySize = 150;
  private readonly storageKey = 'app_cognitive_logs';

  private constructor() {
    this.loadHistoryFromStorage();
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private loadHistoryFromStorage() {
    if (typeof window !== 'undefined') {
      try {
        if (!window.localStorage) return;
        const stored = window.localStorage.getItem(this.storageKey);
        if (stored) {
          this.logsHistory = JSON.parse(stored);
        }
      } catch (err) {
        console.warn('Failed to load logs from localStorage, starting with clean buffer:', err);
      }
    }
  }

  private saveHistoryToStorage() {
    if (typeof window !== 'undefined') {
      try {
        if (!window.localStorage) return;
        window.localStorage.setItem(this.storageKey, JSON.stringify(this.logsHistory));
      } catch (err) {
        // Silently fail if storage fills up or is restricted
      }
    }
  }

  private log(level: LogLevel, channel: LogChannel, message: string, context?: any) {
    let extractedStack: string | undefined = undefined;
    let formattedContext: any = context;

    // Handle deep context and stack traces if Error object passed as context or message
    if (context instanceof Error) {
      extractedStack = context.stack;
      formattedContext = {
        name: context.name,
        message: context.message,
        details: context.toString()
      };
    } else if (context && typeof context === 'object') {
      // Find embedded Error objects inside metadata/context
      for (const [key, val] of Object.entries(context)) {
        if (val instanceof Error) {
          extractedStack = val.stack;
          formattedContext = {
            ...context,
            [key]: {
              name: val.name,
              message: val.message,
              details: val.toString()
            }
          };
          break;
        }
      }
    }

    const entry: LogEntry = {
      id: Math.random().toString(36).substring(2, 11),
      timestamp: new Date().toISOString(),
      level,
      channel,
      message,
      context: formattedContext,
      stack: extractedStack
    };

    // Staging logs history rolling buffer
    this.logsHistory.unshift(entry);
    if (this.logsHistory.length > this.maxHistorySize) {
      this.logsHistory.pop();
    }
    this.saveHistoryToStorage();

    // Standard styling for beautiful console outputs based on severity tags
    const colorMap: Record<LogLevel, string> = {
      [LogLevel.DEBUG]: 'color: #94a3b8; font-weight: bold;',
      [LogLevel.INFO]: 'color: #38bdf8; font-weight: bold;',
      [LogLevel.WARN]: 'color: #f59e0b; font-weight: bold;',
      [LogLevel.ERROR]: 'color: #ef4444; font-weight: bold;',
      [LogLevel.CRITICAL]: 'color: #f43f5e; background-color: #4c0519; font-weight: bold; border-radius: 4px; padding: 1px 3px;',
      [LogLevel.SUCCESS]: 'color: #10b981; font-weight: bold;'
    };

    let formattedString = `[${entry.timestamp}] [${entry.level}] [${entry.channel}] -- ${entry.message}`;
    if (entry.context && (process.env.VITEST || typeof window === 'undefined')) {
      formattedString += ` ${JSON.stringify(entry.context)}`;
    }
    
    // In browser, print colorful messages, in test environments, run fallback console methods
    if (typeof window !== 'undefined' && typeof console !== 'undefined') {
      const extra = entry.context ? entry.context : '';
      const stackString = entry.stack ? `\nStack trace:\n${entry.stack}` : '';
      
      switch (level) {
        case LogLevel.DEBUG:
          console.debug(`%c${formattedString}`, colorMap[level], extra, stackString);
          break;
        case LogLevel.INFO:
          console.info(`%c${formattedString}`, colorMap[level], extra, stackString);
          break;
        case LogLevel.WARN:
          console.warn(`%c${formattedString}`, colorMap[level], extra, stackString);
          break;
        case LogLevel.ERROR:
        case LogLevel.CRITICAL:
          console.error(`%c${formattedString}`, colorMap[level], extra, stackString);
          break;
        case LogLevel.SUCCESS:
          console.log(`%c${formattedString}`, colorMap[level], extra, stackString);
          break;
      }
    } else {
      const extraContextStr = entry.context ? ` ${JSON.stringify(entry.context)}` : '';
      const stackStr = entry.stack ? ` \nStack trace:\n${entry.stack}` : '';
      const logString = `[${entry.timestamp}] [${entry.level}] ${entry.message}${extraContextStr}${stackStr}`;
      
      switch (level) {
        case LogLevel.DEBUG:
          console.debug(logString);
          break;
        case LogLevel.INFO:
        case LogLevel.SUCCESS:
          console.info(logString);
          break;
        case LogLevel.WARN:
          console.warn(logString);
          break;
        case LogLevel.ERROR:
        case LogLevel.CRITICAL:
          console.error(logString);
          break;
      }
    }

    // Proxy errors and essential operations to the server if online
    if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
      const isEssential = level === LogLevel.ERROR || level === LogLevel.CRITICAL || level === LogLevel.WARN || level === LogLevel.SUCCESS || channel === LogChannel.AUTH || channel === LogChannel.SYSTEM_EVO;
      if (isEssential) {
        fetch("/api/system/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `[Client] [${channel}] ${message}`,
            level: level === LogLevel.CRITICAL ? 'ERROR' : (level === LogLevel.SUCCESS ? 'INFO' : level),
            context: entry.context,
            stack: entry.stack
          }),
        }).catch(() => {
          // Fail silently for logger transmission
        });
      }
    }
  }

  // --- PUBLIC API MAPPING ---
  public debug(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.DEBUG, channel, message, context);
  }

  public info(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.INFO, channel, message, context);
  }

  public warn(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.WARN, channel, message, context);
  }

  public error(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.ERROR, channel, message, context);
  }

  public critical(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.CRITICAL, channel, message, context);
  }

  public success(message: string, context?: any, channel = LogChannel.GENERAL) {
    this.log(LogLevel.SUCCESS, channel, message, context);
  }

  // Auth helper methods
  public logAuth(message: string, context?: any, level: LogLevel = LogLevel.INFO) {
    this.log(level, LogChannel.AUTH, message, context);
  }

  // API helper methods
  public logAPI(message: string, context?: any, level: LogLevel = LogLevel.INFO) {
    this.log(level, LogChannel.API_REQUEST, message, context);
  }

  // Data processing helpers
  public logData(message: string, context?: any, level: LogLevel = LogLevel.INFO) {
    this.log(level, LogChannel.DATA_PROCESSING, message, context);
  }

  // History access
  public getHistory(): LogEntry[] {
    return [...this.logsHistory];
  }

  public clearHistory() {
    this.logsHistory = [];
    this.saveHistoryToStorage();
    fetch("/api/system/persistent-logs/clear", { method: "POST" }).catch(() => {});
  }
}

export const logger = Logger.getInstance();
