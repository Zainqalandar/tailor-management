const express = require('express');
const router = express.Router();

const {
	createNote,
	getAllNotes,
	deleteNote,
	getSingleNote,
	updateNote,
} = require('../controllers/note.controller');
const authMiddleware = require('../middlewares/auth.middleware')

// now make routes protected

router.route('/').post(authMiddleware, createNote).get(authMiddleware, getAllNotes);

router.route('/:id').delete(authMiddleware, deleteNote).get(authMiddleware, getSingleNote).put(authMiddleware, updateNote);

module.exports = router;
