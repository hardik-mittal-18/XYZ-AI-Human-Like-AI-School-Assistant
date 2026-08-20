// Real Authentication & Authorization Middleware with JWT and Bcrypt
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './db/database';
import { UserRole, UserStatus } from './db/schema';

const JWT_SECRET = process.env.JWT_SECRET || 'xyz-ai-competition-super-secret-key-2026-academix';
const JWT_EXPIRES_IN = '7d';

export interface AuthTokenPayload {
  userId: string;
  schoolId: string;
  email: string;
  role: UserRole;
  name: string;
  identifierId: string;
  status: UserStatus;
  phone?: string;
}

// Augment Express Request type with authenticated user
export interface AuthenticatedRequest extends Request {
  user?: AuthTokenPayload;
}

export function generateToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): AuthTokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
  } catch (err) {
    return null;
  }
}

export function hashPassword(plainText: string): string {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(plainText, salt);
}

export function comparePassword(plainText: string, hash: string): boolean {
  try {
    return bcrypt.compareSync(plainText, hash);
  } catch (err) {
    return false;
  }
}

// Authentication Middleware
export function authenticateJWT(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing or invalid Bearer token.' });
    return;
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    res.status(401).json({ error: 'Unauthorized: Token expired or invalid.' });
    return;
  }

  // Verify user still exists in database
  const user = db.data.users.find(u => u.id === decoded.userId);
  if (!user) {
    res.status(401).json({ error: 'Unauthorized: User account not found.' });
    return;
  }

  if (user.status !== 'APPROVED') {
    res.status(403).json({ error: `Account access restricted: Account status is ${user.status}. Awaiting Principal approval.` });
    return;
  }

  req.user = decoded;
  next();
}

// Role Authorization Middleware
export function authorizeRoles(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      // Log unauthorized access attempt in audit log
      db.data.audit_logs.unshift({
        id: `aud-${Date.now()}`,
        school_id: req.user.schoolId,
        actor_email: req.user.email,
        actor_role: req.user.role,
        action: 'UNAUTHORIZED_ACCESS_BLOCKED',
        details: `Forbidden role access attempted for ${req.method} ${req.originalUrl}. Required: ${allowedRoles.join(', ')}`,
        ip_address: req.ip || req.socket.remoteAddress,
        status: 'DENIED',
        timestamp: new Date().toISOString(),
      });
      db.save();

      res.status(403).json({
        error: `Forbidden: Your verified role '${req.user.role}' is not authorized to access this resource. Required role(s): ${allowedRoles.join(', ')}.`
      });
      return;
    }

    next();
  };
}
