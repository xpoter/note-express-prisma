import express from 'express'
import NoteController from './note.controller.js'
import validate from '../../common/middleware/validate.middleware.js';
import { createNoteSchema } from './note.validation.js';

const router = express.Router();

const noteController = new NoteController();

//get all notes routes

router.post('/',validate(createNoteSchema),noteController.create.bind(noteController))
router.get('/',noteController.allNotes.bind(noteController))
router.get('/:id', noteController.noteById.bind(noteController))
router.delete('/:id', noteController.deleteNoteById.bind(noteController))
router.put('/:id', noteController.updateNoteById.bind(noteController))


export default router;  