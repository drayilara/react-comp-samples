// PROVIDED, do not edit: a tiny fake API with built-in delays so the race is reproducible.
// GET /challenges/user-card/api/users/1  -> Ada, after 2.5s (slow)
// GET /challenges/user-card/api/users/2  -> Grace, after 0.3s (fast)
// anything else                          -> 404

const USERS: Record<string, { name: string; delayMs: number }> = {
  "1": { name: "Ada Lovelace", delayMs: 2500 },
  "2": { name: "Grace Hopper", delayMs: 300 },
};

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log("id", id)
  const user = USERS[id];
  await new Promise((resolve) => setTimeout(resolve, user?.delayMs ?? 300));
  if (!user) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ id: Number(id), name: user.name });
}
