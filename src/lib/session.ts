import type { Session } from "next-auth";
import { headers } from "next/headers";

/**
 * Login is gone: Conductor is single-user and reachable only on the LAN and tailnet.
 * Every former getServerSession gate now gets this fixed session, so the gates pass
 * without a cookie. The argument is accepted and ignored to keep call sites unchanged.
 *
 * headers() is called on purpose: the real getServerSession read cookies, which kept every
 * gated route dynamic. Without it Next.js prerenders those GET routes at build time and
 * they hit the database during `docker build`.
 */
const SESSION: Session = {
  user: { name: "Conductor" },
  expires: "9999-12-31T23:59:59.999Z",
};

export async function getServerSession(..._args: unknown[]): Promise<Session> {
  headers();
  return SESSION;
}
