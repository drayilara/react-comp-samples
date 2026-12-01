// PROVIDED, do not edit. 200 unique contacts, built once at module load.
export type Contact = { id: number; name: string; email: string };

const FIRST = ["Ada", "Grace", "Alan", "Linus", "Margaret", "Dennis", "Barbara", "Ken", "Edsger", "Donald", "Radia", "Tim", "Guido", "Brendan", "Anders", "Yukihiro", "Bjarne", "James", "Hedy", "Katherine"];
const LAST = ["Lovelace", "Hopper", "Turing", "Torvalds", "Hamilton", "Ritchie", "Liskov", "Thompson", "Dijkstra", "Knuth"];

export const CONTACTS: Contact[] = Array.from({ length: 200 }, (_, i) => {
  const first = FIRST[i % FIRST.length];
  const last = LAST[Math.floor(i / FIRST.length)];
  return { id: i + 1, name: `${first} ${last}`, email: `${first}.${last}@example.com`.toLowerCase() };
});
