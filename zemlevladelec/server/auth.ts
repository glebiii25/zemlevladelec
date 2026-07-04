import crypto from "node:crypto";

const sessions = new Map<string, number>();
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

export function getAdminPassword(): string {
  const password = process.env.ADMIN_PASSWORD;
  if (password) return password;
  console.warn(
    "[auth] ADMIN_PASSWORD не задан. Используется временный пароль для разработки: admin123"
  );
  return "admin123";
}

export function createSessionToken(): string {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, Date.now() + SESSION_TTL_MS);
  return token;
}

export function isValidSession(token: string | undefined): boolean {
  if (!token) return false;
  const expiresAt = sessions.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    sessions.delete(token);
    return false;
  }
  return true;
}

export function revokeSession(token: string) {
  sessions.delete(token);
}

export function verifyPassword(password: string): boolean {
  return password === getAdminPassword();
}

export function extractBearerToken(
  authorization: string | undefined
): string | undefined {
  if (!authorization?.startsWith("Bearer ")) return undefined;
  return authorization.slice(7);
}
