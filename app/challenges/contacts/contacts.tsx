"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Contact = { id: number; name: string; favorite: boolean };

const INITIAL: Contact[] = [
  { id: 1, name: "Ada Lovelace", favorite: true },
  { id: 2, name: "Alan Turing", favorite: false },
  { id: 3, name: "Grace Hopper", favorite: true },
  { id: 4, name: "Linus Torvalds", favorite: false },
];

const btn =
  "rounded border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-100";

function filterContacts(list: Contact[], q: string) {
  return list.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
}

export function Contacts() {
  const [contacts, setContacts] = useState(INITIAL);

  // controls input, so important
  const [query, setQuery] = useState("");
  
  // this can be derived
  // const [visible, setVisible] = useState(INITIAL);

  // this is a duplicate state => it can drift apart from what is is contacts
  // const [selected, setSelected] = useState<Contact | null>(null);

  // we use id to track the selected contact instead.
  const [selectedId, setSelectedId] = useState<null | number>(null)

  // this can be derived
  // const [favoriteCount, setFavoriteCount] = useState(
  //   INITIAL.filter((c) => c.favorite).length,
  // );

  function update(next: Contact[]) {
    setContacts(next);
  }

  function handleSearch(q: string) {
    setQuery(q);
  }

  function toggleFavorite(id: number) {
    update(contacts.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)));
  }

  function rename(id: number, name: string) {
    update(contacts.map((c) => (c.id === id ? { ...c, name } : c)));
  }

  function remove(id: number) {
    update(contacts.filter((c) => c.id !== id));
  }

  // this is the derived version of favoriteCount
  const favoriteCount = contacts.filter((c) => c.favorite).length

  // we can derive the selected contact
  const selectedContact = selectedId ? contacts.find(contact => contact.id === selectedId )  : null

  // we can derive the searched contacts
  const displayedContacts = filterContacts(contacts, query)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section>
        <input
          aria-label="Search"
          placeholder="Search contacts"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="mb-2 w-full rounded border border-neutral-300 px-2 py-1"
        />
        <p className="mb-2 text-sm text-neutral-500">★ {favoriteCount} favorites</p>
        <ul className="space-y-1">
          {displayedContacts.map((c) => (
            <li key={c.id} className="flex items-center gap-2">
              <button className={`${btn} flex-1 text-left`} onClick={() => setSelectedId(c.id)}>
                {c.name}
              </button>
              <button
                className={btn}
                aria-label={`Favorite ${c.name}`}
                onClick={() => toggleFavorite(c.id)}
              >
                {c.favorite ? "★" : "☆"}
              </button>
              <button className={btn} aria-label={`Delete ${c.name}`} onClick={() => remove(c.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        {selectedContact ? (
          <div>
            <h2 className="mb-2 font-semibold">
              Editing {selectedContact.name} {selectedContact.favorite ? "★" : "☆"}
            </h2>
            <Editor key={selectedContact.id} contact={selectedContact} onSave={rename} />
          </div>
        ) : (
          <p className="text-sm text-neutral-500">Select a contact to edit.</p>
        )}
      </section>
    </div>
  );
}

function Editor({
  contact,
  onSave,
}: {
  contact: Contact;
  onSave: (id: number, name: string) => void;
}) {

  // prop threaded to state. this state is only called for the first render of this comp
  // 1st render contact.name is name
  // render 2 .... N, when parent re-renders, useState ignored, the fresh selected contact from the parent not shown
  // drift in parent selected contact and Editor selected contact, parent has the latest.
  // solution is to key the Editor, facing it to unmount and mount again when the key changes, forcing useState to get called.
  const [name, setName] = useState(contact.name);

  return (
    <div className="flex gap-2">
      <input
        aria-label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 rounded border border-neutral-300 px-2 py-1"
      />
      <button className={btn} onClick={() => onSave(contact.id, name)}>
        Save
      </button>
    </div>
  );
}
