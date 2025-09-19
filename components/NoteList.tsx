// components/NoteList.tsx
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface Note {
  id: number;
  title: string;
  content: string;
  created_at: string;
}

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes');
      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id: number) => {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setNotes(notes.filter(note => note.id !== id));
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  if (loading) return <div>Loading notes...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Notes</h2>
      {notes.length === 0 ? (
        <p>No notes yet. Create your first note!</p>
      ) : (
        <div className="grid gap-4">
          {notes.map(note => (
            <div key={note.id} className="border p-4 rounded-lg">
              <h3 className="text-xl font-semibold">{note.title}</h3>
              <p className="text-gray-600">{note.content}</p>
              <p className="text-sm text-gray-400">
                Created: {new Date(note.created_at).toLocaleDateString()}
              </p>
              <button
                onClick={() => deleteNote(note.id)}
                className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
      {session?.user.tenantPlan === 'free' && notes.length >= 3 && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          You've reached the free plan limit of 3 notes. Upgrade to Pro for unlimited notes.
        </div>
      )}
    </div>
  );
}