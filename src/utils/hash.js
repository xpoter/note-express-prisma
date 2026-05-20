import bycrpt from "bcrypt"

const SALT_ROUNDS = 12;

export const hashedPassword = async (password)=>{
    return bycrpt.hash(password, SALT_ROUNDS);
}

export const comparePassword = async (password,hashedPassword,) =>{
    return bycrpt.compare(password,hashedPassword);
}