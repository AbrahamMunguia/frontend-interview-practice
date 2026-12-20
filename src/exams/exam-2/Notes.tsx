'use client';

import { useState } from 'react';

interface INote {
  id: number;
  text: string;
}

interface INoteRowProps {
  note: INote;
  onRemove: () => void;
}

const initialNotes: INote[] = [
  { id: 1, text: 'Call Acme about the late delivery' },
  { id: 2, text: 'Refund ORD-1004' },
  { id: 3, text: 'Ask warehouse for stock count' },
];

function NoteRow({ note, onRemove }: INoteRowProps) {
  const [draft, setDraft] = useState(note.text);

  return (
    <li>
      <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button onClick={onRemove}>Remove</button>
    </li>
  );
}

export default function Notes() {
  const [notes, setNotes] = useState(initialNotes);

  function remove(id: number) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  function addNote() {
    setNotes([...notes, { id: Date.now(), text: '' }]);
  }

  return (
    <div>
      <h2>Notes</h2>
      <ul>
        {notes.map((note, index) => (
          <NoteRow key={index} note={note} onRemove={() => remove(note.id)} />
        ))}
      </ul>
      <button onClick={addNote}>Add note</button>
    </div>
  );
}
