// PROVIDED, do not edit: a tiny in-memory API.
// GET  /challenges/todo-add/api/todos  -> the list
// POST /challenges/todo-add/api/todos  { title } -> adds it after 0.6 s
//   title "fail" -> 500, empty title -> 400
// The list lives in server memory, so it survives page reloads until the dev server restarts.

type Todo = { id: number; title: string };

const todos: Todo[] = [
  { id: 1, title: "Read the React Query docs" },
  { id: 2, title: "Write my first useMutation" },
];
let nextId = 3;

export async function GET() {
  return Response.json(todos);
}

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  const title =
    typeof body === "object" && body !== null && "title" in body && typeof body.title === "string"
      ? body.title.trim()
      : "";
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (title === "fail") return Response.json({ error: "Server error" }, { status: 500 });
  if (!title) return Response.json({ error: "Title required" }, { status: 400 });
  const todo = { id: nextId++, title };
  todos.push(todo);
  return Response.json(todo, { status: 201 });
}
