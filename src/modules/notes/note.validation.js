import { z } from "zod";

export const createNoteSchema = z.object({
    title: z.string().min(4,"Note title too short"),
    content: z.string().min(1,"Content cannot be empty")
  });

