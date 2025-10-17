const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/notesController')

function validateCreate(req, res, next) {
	const { title, content } = req.body || {}
	if (!title || !content) return res.status(400).json({ error: 'title and content are required' })
	next()
}

function validateUpdate(req, res, next) {
	const { title, content } = req.body || {}
	if (title === undefined && content === undefined && req.body.color === undefined) return res.status(400).json({ error: 'nothing to update' })
	next()
}

router.get('/', ctrl.listNotes)
router.post('/', validateCreate, ctrl.createNote)
router.put('/:id', validateUpdate, ctrl.updateNote)
router.delete('/:id', ctrl.deleteNote)

module.exports = router
