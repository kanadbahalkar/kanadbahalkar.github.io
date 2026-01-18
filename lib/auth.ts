/**
 * Authentication utilities for admin-only pages
 * Uses simple password-based authentication with browser storage
 */

const ADMIN_PASSWORD = "admin123"; // TODO: Change this to a secure password
const SESSION_KEY = "admin_session";
const SESSION_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

export interface Session {
  authenticated: boolean;
  expiresAt: number;
}

/**
 * Verify password (client-side check)
 * In production, this should be done server-side with hashed passwords
 */
export function verifyPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

/**
 * Create a session and store in localStorage
 */
export function createSession(): void {
  const session: Session = {
    authenticated: true,
    expiresAt: Date.now() + SESSION_DURATION,
  };
  
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

/**
 * Check if current session is valid
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  
  const sessionData = localStorage.getItem(SESSION_KEY);
  if (!sessionData) return false;
  
  try {
    const session: Session = JSON.parse(sessionData);
    
    // Check if session has expired
    if (Date.now() > session.expiresAt) {
      clearSession();
      return false;
    }
    
    return session.authenticated;
  } catch (error) {
    return false;
  }
}

/**
 * Clear the session (logout)
 */
export function clearSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}

/**
 * Get remaining session time in minutes
 */
export function getSessionTimeRemaining(): number {
  if (typeof window === "undefined") return 0;
  
  const sessionData = localStorage.getItem(SESSION_KEY);
  if (!sessionData) return 0;
  
  try {
    const session: Session = JSON.parse(sessionData);
    const remaining = session.expiresAt - Date.now();
    return Math.max(0, Math.floor(remaining / 60000)); // Convert to minutes
  } catch (error) {
    return 0;
  }
}

