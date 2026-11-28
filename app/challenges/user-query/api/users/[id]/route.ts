// PROVIDED, do not edit: a tiny fake API with built-in delays.
// GET /challenges/user-query/api/users/1  -> Ada, after 1.5 s (slow)
// GET /challenges/user-query/api/users/2  -> Grace, after 0.3 s
// GET /challenges/user-query/api/users/3  -> Alan, after 0.3 s
// anything else                           -> 404

const USERS: Record<string, { name: string; delayMs: number }> = {
  "1": { name: "Ada Lovelace", delayMs: 1500 },
  "2": { name: "Grace Hopper", delayMs: 300 },
  "3": { name: "Alan Turing", delayMs: 300 },
};

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = USERS[id];
  await new Promise((resolve) => setTimeout(resolve, user?.delayMs ?? 300));
  if (!user) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ id: Number(id), name: user.name });
}
