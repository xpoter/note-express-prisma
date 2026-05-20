import {prisma} from '../../core/db.js'

export default class NoteRepository {
  //create notes here
  async createNote(data) {
     console.log("CREATE NOTE DATA:", data);
    const note = await prisma.note.create({
      data: data,
    });
    return note;
  }

  //get all notes

  async getNotes(skip,limit) {
    const notes = await prisma.note.findMany({
      skip:skip,
      take: limit,
      orderBy:{
        id:"desc",
      }
    });
    return notes;
  }
  async countNotes() {
  return prisma.note.count();
}

  //get note by Id
  async getNoteById(id) {
    return  prisma.note.findUnique({
      where: {
        id: id,
      },
    });
  }

  //delete the mf by id

  async deleteNoteById(id){
    return await prisma.note.delete({
      where:{id:id},
    })
  }

  //update note by id

  async updateNoteById(id,data){
    return await prisma.note.update({
      where:{id:id},
      data:data
    });
  }
}


