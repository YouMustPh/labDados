/*
  Warnings:

  - You are about to drop the `ARTISTA` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MUSICA` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MUSICA_PLAYLIST` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PLAYLIST` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `USUARIO` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "MUSICA" DROP CONSTRAINT "MUSICA_artista_id_fkey";

-- DropForeignKey
ALTER TABLE "MUSICA_PLAYLIST" DROP CONSTRAINT "MUSICA_PLAYLIST_musica_id_fkey";

-- DropForeignKey
ALTER TABLE "MUSICA_PLAYLIST" DROP CONSTRAINT "MUSICA_PLAYLIST_playlist_id_usuario_id_fkey";

-- DropForeignKey
ALTER TABLE "PLAYLIST" DROP CONSTRAINT "PLAYLIST_usuario_id_fkey";

-- DropTable
DROP TABLE "ARTISTA";

-- DropTable
DROP TABLE "MUSICA";

-- DropTable
DROP TABLE "MUSICA_PLAYLIST";

-- DropTable
DROP TABLE "PLAYLIST";

-- DropTable
DROP TABLE "USUARIO";

-- CreateTable
CREATE TABLE "artista" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nacionalidade" TEXT,

    CONSTRAINT "artista_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuario" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "playlist" (
    "playlist_id" INTEGER NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "nome" TEXT NOT NULL,
    "data_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "playlist_pkey" PRIMARY KEY ("playlist_id","usuario_id")
);

-- CreateTable
CREATE TABLE "musica" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "duracao_segundos" INTEGER NOT NULL,
    "artista_id" INTEGER NOT NULL,

    CONSTRAINT "musica_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "musica_playlist" (
    "musica_id" INTEGER NOT NULL,
    "playlist_id" INTEGER NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "ordem_na_playlist" INTEGER NOT NULL,

    CONSTRAINT "musica_playlist_pkey" PRIMARY KEY ("musica_id","playlist_id","usuario_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "artista_nome_key" ON "artista"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_username_key" ON "usuario"("username");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "musica_playlist_playlist_id_usuario_id_ordem_na_playlist_key" ON "musica_playlist"("playlist_id", "usuario_id", "ordem_na_playlist");

-- AddForeignKey
ALTER TABLE "playlist" ADD CONSTRAINT "playlist_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "musica" ADD CONSTRAINT "musica_artista_id_fkey" FOREIGN KEY ("artista_id") REFERENCES "artista"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "musica_playlist" ADD CONSTRAINT "musica_playlist_musica_id_fkey" FOREIGN KEY ("musica_id") REFERENCES "musica"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "musica_playlist" ADD CONSTRAINT "musica_playlist_playlist_id_usuario_id_fkey" FOREIGN KEY ("playlist_id", "usuario_id") REFERENCES "playlist"("playlist_id", "usuario_id") ON DELETE CASCADE ON UPDATE CASCADE;
