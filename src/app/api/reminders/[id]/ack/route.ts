import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/session";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { today } from "@/lib/dates";
import { hasBearer } from "@/lib/bearer";

// POST — acknowledge a reminder for today (marks it taken; hides until tomorrow).
// Session (web) or bearer (Todo.app daemon).
export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = hasBearer(req) ? true : await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await prisma.reminder.update({
      where: { id: params.id },
      data: { lastAckOn: today() },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
