/**
 * Data client used by the whole app.
 *
 * The UI only talks to the backend through this module. If Supabase
 * credentials are present it connects to the real project; otherwise it runs
 * on an in-memory database seeded with fictional data, so the public demo
 * works without accounts, keys or a server.
 */
import { createClient } from "@supabase/supabase-js";
import { createDemoClient } from "../demo/demo-db";
import { seed, relations } from "../demo/seed";
import { rpc } from "../demo/rpc";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isDemo = !(url && anonKey);

export const supabase = isDemo
  ? createDemoClient({ seed, relations, rpc, storageKey: "rackly-demo-v1" })
  : createClient(url, anonKey);
