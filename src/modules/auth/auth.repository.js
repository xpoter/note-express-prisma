import { prisma } from "../../core/db.js";

export default class AuthRepository {
  async createUser(data) {
    return await prisma.user.create({ data });
  }

  async findUserByUUID(uuid) {
    return await prisma.user.findUnique({ where: { uuid: uuid } });
  }

  async findUserByEmail(email) {
    return await prisma.user.findUnique({ where: { email: email } });
  }

  async createSession(data) {
    return await prisma.authSession.create({ data });
  }

  async findSessionByToken(refreshToken){
    return await prisma.authSession.findUnique({where:{refreshToken}})
  }

  async deleteSessionByToken(refreshToken){
    return await prisma.authSession.delete({where:{refreshToken}})
  }
}
