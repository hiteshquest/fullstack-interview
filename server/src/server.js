const path = require('path')
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const notesRouter = require('./routes/notes')
const errorHandler = require('./middleware/errorHandler')

const app = express()

// Global middlewares
app.use(morgan('tiny'))
app.use(cors())
app.use(express.json()) // parse JSON bodies globally

// API routes
app.use('/api/notes', notesRouter)

// Serve client (single-page app)
app.use(express.static(path.join(__dirname, '..', '..', 'client')))
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '..', '..', 'client', 'index.html')))

// Centralized error handler (returns JSON)
app.use(errorHandler)

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Server running on http://localhost:${port}`))
