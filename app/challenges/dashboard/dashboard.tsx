"use client";

// Spec: README.md (same folder). Edit this file only.

type User = { name: string; plan: "Free" | "Pro" };

const USER: User = { name: "Ada Lovelace", plan: "Pro" };

const link = "block rounded px-2 py-1 hover:bg-neutral-100";

// composition: I have brought sidebar and useBadge up to Dashboard to feed directly on user.
// this pattern of composition will solve most case of prop drilling and is more performant than the knee jerk reaction of 
// reaching for Context API.
export function Dashboard({ user = USER }: { user?: User }) {


  // decision for structure of sidebar should stay up here because boolean prop can conflict as app grows, so one place to
  // see and decide is better than passing multiple e.g isAdmin, isPro, isFree, can accidentally all become true
  const sidebarLinks = (
      <><a href="#overview" className={link}>
        Overview
      </a>
      <a href="#projects" className={link}>
        Projects
      </a>
      {user.plan === "Pro" && <a href="#billing" className={link}>
          Billing
      </a>}
      </>
      )


  return (
    <Layout title="Overview" sidebar={<Sidebar footer={<UserBadge user={user}/>} >{sidebarLinks}</Sidebar>}>
      <p>Welcome back, {user.name}.</p>
    </Layout>
  );
}

function Layout({
  title,
  sidebar,
  children,
}: {
  title: string;
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-[12rem_1fr]">
      {sidebar}
      <main className="space-y-2">
        <h1 className="text-xl font-semibold">{title}</h1>
        {children}
      </main>
    </div>
  );
}

function Sidebar({ footer, children }: { footer: React.ReactNode, children: React.ReactNode}) {
  return (
    <nav aria-label="Sidebar" className="space-y-1 border-r border-neutral-200 pr-4">
        {children}
      <div className="pt-4">
        {footer}
      </div>
    </nav>
  );
}

function UserBadge({ user }: { user: User }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium">
        {initials}
      </span>
      <span>
        <span className="block font-medium">{user.name}</span>
        <span className="block text-neutral-500">{user.plan}</span>
      </span>
    </div>
  );
}
