const { randomUUID } = require('crypto')

const now = () => new Date().toISOString()

let notes = [
  {
    id: randomUUID(),
    title: 'Welcome',
    content: 'This is a mock note. Edit or delete me!',
    color: 'yellow',
    created_at: now(),
    updated_at: now()
  },
  {
    id: randomUUID(),
    title: 'Meeting notes',
    content: 'Discuss Q4 roadmap and milestones. Action items assigned to the team.',
    color: 'blue',
    created_at: now(),
    updated_at: now()
  },
  {
    id: randomUUID(),
    title: 'Grocery list',
    content: 'Milk, Eggs, Bread, Bananas, Coffee.',
    color: 'green',
    created_at: now(),
    updated_at: now()
  },
  {
    id: randomUUID(),
    title: 'Book ideas',
    content: 'Outline chapter 1: motivation. Chapter 2: patterns. Chapter 3: examples.',
    color: null,
    created_at: now(),
    updated_at: now()
  },
  {
    id: randomUUID(),
    title: 'Bug: login',
    content: 'Users report intermittent failures when logging in via SSO. Steps to reproduce attached.',
    color: 'yellow',
    created_at: now(),
    updated_at: now()
  },
  {
    id: randomUUID(),
    title: 'Travel plan',
    content: 'Visit Kyoto, Osaka, and Tokyo. Book hotels and check seasonal festivals.',
    color: 'blue',
    created_at: now(),
    updated_at: now()
  }
]

module.exports = {
  getAll: () => notes,
  findById: (id) => notes.find((n) => n.id === id),
  create: ({ title, content, color }) => {
    const note = { id: randomUUID(), title, content, color: color || null, created_at: now(), updated_at: now() }
    notes.unshift(note)
    return note
  },
  update: (id, data) => {
    const note = notes.find((n) => n.id === id)
    if (!note) return null
    if (data.title !== undefined) note.title = data.title
    if (data.content !== undefined) note.content = data.content
    if (data.color !== undefined) note.color = data.color
    note.updated_at = now()
    return note
  },
  remove: (id) => {
    const idx = notes.findIndex(n => n.id === id)
    if (idx === -1) return false
    notes.splice(idx, 1)
    return true
  }
}
