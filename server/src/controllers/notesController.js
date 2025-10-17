const store = require('../mock/notes')

exports.listNotes = (req, res) => {
  const q = (req.query.q || '').toLowerCase()
  const all = store.getAll()
  const notes = q ? all.filter((n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)) : all
  res.json({ notes })
}

exports.createNote = (req, res) => {
  const { title, content, color } = req.body
  const note = store.create({ title, content, color })
  res.status(201).json(note)
}

exports.updateNote = (req, res) => {
  const { id } = req.params
  const { title, content, color } = req.body
  const note = store.update(id, { title, content, color })
  if (!note) return res.status(404).json({ error: 'Note not found' })
  res.json(note)
}

exports.deleteNote = (req, res) => {
  const { id } = req.params
  const ok = store.remove(id)
  if (!ok) return res.status(404).json({ error: 'Note not found' })
  res.status(204).end()
}
