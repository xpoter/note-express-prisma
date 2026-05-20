import AppError from "../../common/errors/AppError.js";
import NoteRepository from "./note.repository.js";

const notesRepository = new NoteRepository();

class NoteService {
  //check if not note title is less than 100
  checkTitleLen(title) {
    return title.length <= 100;
  }

  async createNote({ title, content, authorId }) {
    if (!this.checkTitleLen(title)) {
      throw new AppError("title cannot exceed 100 character", 400);
    }
    return await notesRepository.createNote({ title, content, authorId});
  }
  //get all notes
  async getAllNotes(page, limit) {
    const skip = (page - 1) * limit;
    //get note count and notes
    const [notes, total] = await Promise.all([
      notesRepository.getNotes(skip, limit),
      notesRepository.countNotes(),
    ]);

    return {
      data: notes,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  //get notes by id

  async getNoteById(id) {
    const note = await notesRepository.getNoteById(id);
    if (!note) {
      throw new AppError("Note not found", 404);
    }
    return note;
  }

  //update note by id

  async updateNoteById(id, data) {
    await this.getNoteById(id);
    return await notesRepository.updateNoteById(id, data);
  }
  //delete note by id
  async deleteNoteById(id) {
    return await notesRepository.deleteNoteById(id);
  }
}
export default NoteService;
