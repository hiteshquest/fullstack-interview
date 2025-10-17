import { useEffect, useState } from 'react'
import './App.css'

function NoteCard({ note, onDelete, onEdit }) {
  const cls = `note ${note.color || ''}`.trim()
  return (
    <div className={cls}>
      <h4>{note.title}</h4>
      <div className="content">{note.content}</div>
      <div className="meta">{new Date(note.updated_at).toLocaleString()}</div>
      <div className="actions">
        <button onClick={() => onEdit(note)}>Edit</button>
        <button onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </div>
  )
}

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(false)
  const [newNote, setNewNote] = useState({ title: '', content: '', color: '' })

  useEffect(() => {
    setLoading(true)
    fetch('/api/notes')
      .then((r) => r.json())
      .then((data) => setNotes(data.notes || []))
      .catch((err) => console.error('Failed to fetch notes', err))
      .finally(() => setLoading(false))
  }, [])

  function handleDelete(id) {
    if (!confirm('Delete this note?')) return
    fetch('/api/notes/' + id, { method: 'DELETE' }).then((r) => {
      if (r.status === 204) setNotes((s) => s.filter((n) => n.id !== id))
      else r.json().then((d) => alert(d.error || 'Delete failed'))
    })
  }

  const [editing, setEditing] = useState(null)

  function startEdit(note) {
    setEditing({ ...note })
  }

  function cancelEdit() {
    setEditing(null)
  }

  function saveEdit(ev) {
    ev.preventDefault()
    const id = editing.id
    const payload = { title: editing.title, content: editing.content, color: editing.color }
    fetch('/api/notes/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then((r) => {
        if (!r.ok) return r.json().then((d) => Promise.reject(d))
        return r.json()
      })
      .then((updated) => {
        setNotes((s) => s.map((n) => (n.id === updated.id ? updated : n)))
        setEditing(null)
      })
      .catch((err) => alert(err.error || 'Update failed'))
  }

  function handleCreate(ev) {
    ev.preventDefault()
    if (!newNote.title.trim() || !newNote.content.trim()) {
      alert('title and content are required')
      return
    }
    const payload = { title: newNote.title, content: newNote.content, color: newNote.color || undefined }
    fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then((r) => {
        if (!r.ok) return r.json().then((d) => Promise.reject(d))
        return r.json()
      })
      .then((created) => {
        setNotes((s) => [created, ...s])
        setNewNote({ title: '', content: '', color: '' })
      })
      .catch((err) => alert(err.error || 'Create failed'))
  }


  return (
    <div id="app-root">
      <header>
        <h1>Notes app</h1>
      </header>
      <section className="create-panel">
        <h3>Create a note</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Title" value={newNote.title} onChange={(e) => setNewNote((s) => ({ ...s, title: e.target.value }))} />
          <select value={newNote.color} onChange={(e) => setNewNote((s) => ({ ...s, color: e.target.value }))}>
            <option value="">No color</option>
            <option value="yellow">Yellow</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
          </select>
          <textarea placeholder="Content" value={newNote.content} onChange={(e) => setNewNote((s) => ({ ...s, content: e.target.value }))} />
          <div style={{ marginTop: 8 }}>
            <button type="submit">Create</button>
          </div>
        </form>
      </section>

      {loading ? (
        <p>Loading notes…</p>
      ) : (
        <>
          <div className="grid">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={handleDelete} onEdit={startEdit} />
            ))}
          </div>

          {editing && (
            <div className="edit-panel">
              <h3>Editing</h3>
              <form onSubmit={saveEdit}>
                <input value={editing.title} onChange={(e) => setEditing((s) => ({ ...s, title: e.target.value }))} />
                <select value={editing.color || ''} onChange={(e) => setEditing((s) => ({ ...s, color: e.target.value || null }))}>
                  <option value="">No color</option>
                  <option value="yellow">Yellow</option>
                  <option value="blue">Blue</option>
                  <option value="green">Green</option>
                </select>
                <textarea value={editing.content} onChange={(e) => setEditing((s) => ({ ...s, content: e.target.value }))} />
                <div style={{ marginTop: 8 }}>
                  <button type="submit">Save</button>
                  <button type="button" onClick={cancelEdit}>Cancel</button>
                </div>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
