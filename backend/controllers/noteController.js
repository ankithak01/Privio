import Note from "../models/Note.js";

// @desc    Create a note
// @route   POST /api/notes
// @access  Private
export const createNote = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content) {
      res.status(400);
      throw new Error("Please provide title and content");
    }

    const note = await Note.create({
      userId: req.user._id,
      title,
      content,
      category: category || "personal",
    });

    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all notes for logged in user
// @route   GET /api/notes
// @access  Private
export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });

    if (!note) {
      res.status(404);
      throw new Error("Note not found or unauthorized");
    }

    const { title, content, category } = req.body;
    note.title = title || note.title;
    note.content = content || note.content;
    note.category = category || note.category;

    const updatedNote = await note.save();
    res.status(200).json(updatedNote);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });

    if (!note) {
      res.status(404);
      throw new Error("Note not found or unauthorized");
    }

    await note.deleteOne();
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    next(error);
  }
};
