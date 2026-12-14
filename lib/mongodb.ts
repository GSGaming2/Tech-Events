import mongoose, { type Mongoose } from 'mongoose';

/** Cached connection shape stored on globalThis to survive Next.js hot reloads. */
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var -- globalThis augmentation requires var.
  var mongooseCache: MongooseCache | undefined;
}

const MONGODB_URI: string | undefined = process.env.MONGODB_URI;

// Reuse the cached connection/promise in development to prevent exhausting MongoDB connections.
const cached: MongooseCache = globalThis.mongooseCache ?? { conn: null, promise: null };
globalThis.mongooseCache = cached;

/**
 * Establishes (or reuses) a Mongoose connection to MongoDB.
 * Throws if MONGODB_URI is not configured.
 */
export async function connectToDatabase(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!MONGODB_URI) {
    throw new Error('Missing environment variable: MONGODB_URI');
  }

  if (!cached.promise) {
    // bufferCommands: false fails fast when the connection is not ready.
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // Clear the pending promise so subsequent calls can retry after a failure.
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
