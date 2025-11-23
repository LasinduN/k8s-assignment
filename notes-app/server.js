const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

let notes = [];
let idCounter = 1;

// GET /api/notes - Retrieve all notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

// POST /api/notes - Create a new note
app.post('/api/notes', (req, res) => {
    const { content } = req.body;
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }
    const newNote = {
        id: idCounter++,
        content,
        createdAt: new Date()
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// DELETE /api/notes/:id - Delete a note
app.delete('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    notes = notes.filter(note => note.id !== id);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
