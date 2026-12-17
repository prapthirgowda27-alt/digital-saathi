import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';

export interface FirebaseAuthRequest extends Request {
  firebaseUser?: DecodedIdToken;
}

export async function verifyFirebaseBearer(header?: string): Promise<DecodedIdToken | null> {
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  const token = header.slice('Bearer '.length).trim();
  if (!token) return null;
  try {
    return await adminAuth.verifyIdToken(token);
  } catch {
    return null;
  }
}

export const requireFirebaseAuth = async (
  req: FirebaseAuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const decoded = await verifyFirebaseBearer(req.headers.authorization);
  if (!decoded) {
    res.status(401).json({ error: 'Please sign in with Google to continue.' });
    return;
  }
  req.firebaseUser = decoded;
  next();
};
