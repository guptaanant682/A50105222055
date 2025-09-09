import { createLogger, Log, LogLevel, FrontendPackage } from '../logging-middleware';

const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbmFudC5ndXB0YTRAcy5hbWl0eS5lZHUiLCJleHAiOjE3NTczOTkxNDgsImlhdCI6MTc1NzM5ODI0OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjUxZTQ1OTY2LTUzM2QtNDcyYy1hNTBmLTUxYjZlNjU0NjA0MiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFuYW50IGd1cHRhIiwic3ViIjoiZGVmYjUxOTUtZjA2YS00MDlmLWEwMzgtNzAwOWFkYjM1MDE0In0sImVtYWlsIjoiYW5hbnQuZ3VwdGE0QHMuYW1pdHkuZWR1IiwibmFtZSI6ImFuYW50IGd1cHRhIiwicm9sbE5vIjoiYTUwMTA1MjIyMDU1IiwiYWNjZXNzQ29kZSI6IlRxRm5qSCIsImNsaWVudElEIjoiZGVmYjUxOTUtZjA2YS00MDlmLWEwMzgtNzAwOWFkYjM1MDE0IiwiY2xpZW50U2VjcmV0IjoidnVQakpiSFZZdVJyd3FWdCJ9.c0yGOC5SEFiN_q3KdxZNvZQ8stVj2rKbiw2rMcEt3_0';

const logger = createLogger({
  accessToken: ACCESS_TOKEN,
  timeout: 5000,
});

export class LoggingService {
  static async logInfo(packageName: FrontendPackage, message: string): Promise<void> {
    try {
      await Log('frontend', 'info', packageName, message);
      console.log(`[${packageName}] INFO: ${message}`);
    } catch (error) {
      console.warn('Failed to send log:', error);
    }
  }

  static async logError(packageName: FrontendPackage, message: string): Promise<void> {
    try {
      await Log('frontend', 'error', packageName, message);
      console.error(`[${packageName}] ERROR: ${message}`);
    } catch (error) {
      console.warn('Failed to send error log:', error);
    }
  }

  static async logWarning(packageName: FrontendPackage, message: string): Promise<void> {
    try {
      await Log('frontend', 'warn', packageName, message);
      console.warn(`[${packageName}] WARN: ${message}`);
    } catch (error) {
      console.warn('Failed to send warning log:', error);
    }
  }

  static async logDebug(packageName: FrontendPackage, message: string): Promise<void> {
    try {
      await Log('frontend', 'debug', packageName, message);
      console.debug(`[${packageName}] DEBUG: ${message}`);
    } catch (error) {
      console.warn('Failed to send debug log:', error);
    }
  }

  static async logUserAction(action: string, details?: any): Promise<void> {
    const message = details ? `${action}: ${JSON.stringify(details)}` : action;
    await this.logInfo('component', `User action - ${message}`);
  }

  static async logApiCall(method: string, endpoint: string, success: boolean): Promise<void> {
    const message = `API ${method} ${endpoint} - ${success ? 'SUCCESS' : 'FAILED'}`;
    if (success) {
      await this.logInfo('api', message);
    } else {
      await this.logError('api', message);
    }
  }

  static async logPageView(pageName: string): Promise<void> {
    await this.logInfo('page', `Page viewed: ${pageName}`);
  }

  static async logComponentMount(componentName: string): Promise<void> {
    await this.logDebug('component', `Component mounted: ${componentName}`);
  }

  static async logComponentUnmount(componentName: string): Promise<void> {
    await this.logDebug('component', `Component unmounted: ${componentName}`);
  }
}

export default LoggingService;