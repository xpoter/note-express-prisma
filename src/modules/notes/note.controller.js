
import AppError from "../../common/errors/AppError.js";
import { asyncHandler } from "../../common/errors/asyncHandler.js";
import NoteService from "./note.service.js";

const noteService = new NoteService();

export default class NoteController {
  //get create note request and call note service

  create = asyncHandler(async (req, res) => {
    //get title and content
    const { title, content } = req.body;
    const authorId = req.user.uuid;
    const note = await noteService.createNote({title, content, authorId});
    return res.status(201).json({
      success: true,
      data: note,
    });
  });

  allNotes = asyncHandler(async (req, res) => {

    //get query params for pagination

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
        throw new AppError("Page and limit must be positive integer", 400);
    }

    if (limit>100) {
        throw new AppError("Limit too large", 400);        
    }

    const result = await noteService.getAllNotes(page,limit);


    return res.status(200).json({
      success: true,
      ...result,
    });
  });

  noteById = asyncHandler(async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      throw new AppError("Invalid note id", 400);
    }

    const note = await noteService.getNoteById(id);

    return res.status(200).json({
      success: true,
      data: note,
    });
  });

  updateNoteById = asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { title, content } = req.body;
    if (isNaN(id)) {
      throw new AppError("Invalid id", 400);
    }

    if (!title?.trim() && !content?.trim()) {
      throw new AppError("Title and Content cannot be blank", 400);
    }
    const updatedNote = await noteService.updateNoteById(id, {
      ...(title && { title }),
      ...(content && { content }),
    });

    return res.status(200).json({
      success: true,
      data: updatedNote,
    });
  });

  //delete not by id
  deleteNoteById = asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      throw new AppError("Invalid id", 400);
    }
    await noteService.deleteNoteById(id);

    return res.status(200).json({
      success: true,
      message: "Note deleted successful",
    });
  });
}
