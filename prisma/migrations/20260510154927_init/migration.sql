-- CreateTable
CREATE TABLE "Notes" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "content" VARCHAR(255) NOT NULL,

    CONSTRAINT "Notes_pkey" PRIMARY KEY ("id")
);
