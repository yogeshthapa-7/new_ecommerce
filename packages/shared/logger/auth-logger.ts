// Auth-specific logging service
import { AnyType } from "@lapsi/shared/types/any-type";

interface AuthLogEvent {
  event: string;
  username?: string;
  userId?: string;
  timestamp: string;
  ip?: string;
  userAgent?: string;
  success: boolean;
  errorMessage?: string;
  metadata?: Record<string, AnyType>;
}

interface LogLevel {
  ERROR: "error";
  WARN: "warn";
  INFO: "info";
  DEBUG: "debug";
}

class AuthLogger {
  private logLevel: keyof LogLevel;
  private enableConsoleLogging: boolean;
  private enableRemoteLogging: boolean;
  private apiEndpoint?: string;

  constructor() {
    this.logLevel = (process.env.NODE_ENV === "production" ? "INFO" : "DEBUG") as keyof LogLevel;
    this.enableConsoleLogging = process.env.NODE_ENV !== "production";
    this.enableRemoteLogging = process.env.NEXT_PUBLIC_ENABLE_REMOTE_LOGGING === "true";
    this.apiEndpoint = process.env.NEXT_PUBLIC_LOGGING_API_URL;
  }

  private formatLogMessage(level: string, event: string, data?: AnyType): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] [AUTH] ${event}${data ? `: ${JSON.stringify(data)}` : ""}`;
  }

  private shouldLog(level: keyof LogLevel): boolean {
    const levels: Record<keyof LogLevel, number> = {
      ERROR: 0,
      WARN: 1,
      INFO: 2,
      DEBUG: 3,
    };
    return levels[level] <= levels[this.logLevel];
  }

  private async sendToRemote(logData: AuthLogEvent): Promise<void> {
    if (!this.enableRemoteLogging || !this.apiEndpoint) {
      return;
    }

    try {
      await fetch(this.apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...logData,
          service: "auth",
          environment: process.env.NODE_ENV,
        }),
      });
    } catch (error) {
      console.warn("Failed to send log to remote service:", error);
    }
  }

  private getClientInfo(): { ip?: string; userAgent?: string } {
    if (typeof window === "undefined") {
      return {};
    }

    return {
      userAgent: navigator.userAgent,
      // IP would typically be determined server-side
    };
  }

  private log(level: keyof LogLevel, event: string, data?: Partial<AuthLogEvent>): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const logData: AuthLogEvent = {
      event,
      timestamp: new Date().toISOString(),
      success: level !== "ERROR",
      ...this.getClientInfo(),
      ...data,
    };

    // Console logging
    if (this.enableConsoleLogging) {
      const message = this.formatLogMessage(level, event, data);
      switch (level) {
        case "ERROR":
          console.error(message);
          break;
        case "WARN":
          console.warn(message);
          break;
        case "INFO":
          console.info(message);
          break;
        case "DEBUG":
          console.debug(message);
          break;
      }
    }

    // Remote logging (fire and forget)
    this.sendToRemote(logData).catch(() => {
      // Silently fail remote logging
    });
  }

  // Public logging methods for auth events
  loginAttempt(username: string, metadata?: Record<string, AnyType>): void {
    this.log("INFO", "LOGIN_ATTEMPT", {
      username,
      metadata,
    });
  }

  loginSuccess(username: string, userId?: string, metadata?: Record<string, AnyType>): void {
    this.log("INFO", "LOGIN_SUCCESS", {
      username,
      userId,
      success: true,
      metadata,
    });
  }

  loginFailure(username: string, errorMessage: string, metadata?: Record<string, AnyType>): void {
    this.log("ERROR", "LOGIN_FAILURE", {
      username,
      success: false,
      errorMessage,
      metadata,
    });
  }

  logout(username?: string, userId?: string, metadata?: Record<string, AnyType>): void {
    this.log("INFO", "LOGOUT", {
      username,
      userId,
      success: true,
      metadata,
    });
  }

  tokenRefresh(userId?: string, success: boolean = true, errorMessage?: string): void {
    this.log(success ? "INFO" : "ERROR", "TOKEN_REFRESH", {
      userId,
      success,
      errorMessage,
    });
  }

  sessionExpired(userId?: string, reason?: string): void {
    this.log("WARN", "SESSION_EXPIRED", {
      userId,
      success: false,
      errorMessage: reason,
    });
  }

  unauthorizedAccess(path?: string, userId?: string): void {
    this.log("WARN", "UNAUTHORIZED_ACCESS", {
      userId,
      success: false,
      metadata: { path },
    });
  }

  passwordChange(userId: string, success: boolean, errorMessage?: string): void {
    this.log(success ? "INFO" : "ERROR", "PASSWORD_CHANGE", {
      userId,
      success,
      errorMessage,
    });
  }

  profileUpdate(userId: string, changes: string[], success: boolean = true): void {
    this.log(success ? "INFO" : "ERROR", "PROFILE_UPDATE", {
      userId,
      success,
      metadata: { changes },
    });
  }

  securityEvent(event: string, userId?: string, severity: "high" | "medium" | "low" = "medium"): void {
    this.log(severity === "high" ? "ERROR" : "WARN", "SECURITY_EVENT", {
      userId,
      success: false,
      errorMessage: event,
      metadata: { severity },
    });
  }

  // Generic auth error logging
  authError(error: Error | string, context?: string, userId?: string): void {
    const errorMessage = typeof error === "string" ? error : error.message;
    const stack = typeof error === "object" ? error.stack : undefined;
    
    this.log("ERROR", "AUTH_ERROR", {
      userId,
      success: false,
      errorMessage,
      metadata: { context, stack },
    });
  }

  // Debug logging for development
  debug(message: string, data?: AnyType): void {
    this.log("DEBUG", "DEBUG", {
      errorMessage: message,
      metadata: data,
    });
  }
}

// Create singleton instance
export const authLogger = new AuthLogger();

// Export convenience functions
export const logAuthEvent = {
  loginAttempt: (username: string, metadata?: Record<string, AnyType>) =>
    authLogger.loginAttempt(username, metadata),

  loginSuccess: (username: string, userId?: string, metadata?: Record<string, AnyType>) =>
    authLogger.loginSuccess(username, userId, metadata),

  loginFailure: (username: string, error: string, metadata?: Record<string, AnyType>) =>
    authLogger.loginFailure(username, error, metadata),

  logout: (username?: string, userId?: string) =>
    authLogger.logout(username, userId),

  tokenRefresh: (userId?: string, success?: boolean, error?: string) =>
    authLogger.tokenRefresh(userId, success, error),

  sessionExpired: (userId?: string, reason?: string) =>
    authLogger.sessionExpired(userId, reason),

  unauthorizedAccess: (path?: string, userId?: string) =>
    authLogger.unauthorizedAccess(path, userId),

  securityEvent: (event: string, userId?: string, severity?: "high" | "medium" | "low") =>
    authLogger.securityEvent(event, userId, severity),

  error: (error: Error | string, context?: string, userId?: string) =>
    authLogger.authError(error, context, userId),

  debug: (message: string, data?: AnyType) =>
    authLogger.debug(message, data),
};

export default authLogger;