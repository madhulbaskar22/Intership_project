const Note = require('../models/Note');

const createNote = async (req, res) => {
  try {
    const { title, content, pinned } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const note = await Note.create({
      user: req.user._id,
      title,
      content,
      pinned: Boolean(pinned),
    });

    return res.status(201).json(note);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ pinned: -1, createdAt: -1 });
    return res.json(notes);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this note' });
    }

    return res.json(note);
  } catch (error) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this note' });
    }

    note.title = req.body.title ?? note.title;
    note.content = req.body.content ?? note.content;
    if (typeof req.body.pinned === 'boolean') {
      note.pinned = req.body.pinned;
    }

    const updated = await note.save();
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    await note.deleteOne();
    return res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
};
