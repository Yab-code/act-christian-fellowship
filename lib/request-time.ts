import "server-only";
import { connection } from "next/server";

/**
 * The current time, read when the request comes in. Waiting for connection()
 * stops Next from pre-rendering the page at build time, which would freeze
 * "next Monday" on the day of the build.
 */
export async function requestTime(): Promise<number> {
  await connection();
  return Date.now();
}
