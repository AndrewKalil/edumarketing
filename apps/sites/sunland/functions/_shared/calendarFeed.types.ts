export interface FeedEnv {
  VITE_SUPABASE_URL: string;
  VITE_SUPABASE_ANON_KEY: string;
  VITE_SITE_URL?: string;
}

export interface FeedContext {
  request: Request;
  env: FeedEnv;
  waitUntil: (promise: Promise<unknown>) => void;
}

export interface FeedInput {
  env: FeedEnv;
  // The address the feed was asked for, used when no site address is configured.
  requestUrl: string;
  now: Date;
}

export interface FeedSchool {
  name: string;
  timezone: string;
  schoolYearStartsOn: string | null;
  schoolYearEndsOn: string | null;
}

// Cloudflare adds a shared response cache that the standard types do not know.
export interface EdgeCacheStorage {
  default: Cache;
}
