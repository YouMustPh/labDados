-- CreateTable
CREATE TABLE "ARTISTA" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nacionalidade" TEXT,

    CONSTRAINT "ARTISTA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "USUARIO" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "USUARIO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PLAYLIST" (
    "playlist_id" INTEGER NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "nome" TEXT NOT NULL,
    "data_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PLAYLIST_pkey" PRIMARY KEY ("playlist_id","usuario_id")
);

-- CreateTable
CREATE TABLE "MUSICA" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "duracao_segundos" INTEGER NOT NULL,
    "artista_id" INTEGER NOT NULL,

    CONSTRAINT "MUSICA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MUSICA_PLAYLIST" (
    "musica_id" INTEGER NOT NULL,
    "playlist_id" INTEGER NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "ordem_na_playlist" INTEGER NOT NULL,

    CONSTRAINT "MUSICA_PLAYLIST_pkey" PRIMARY KEY ("musica_id","playlist_id","usuario_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ARTISTA_nome_key" ON "ARTISTA"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "USUARIO_username_key" ON "USUARIO"("username");

-- CreateIndex
CREATE UNIQUE INDEX "USUARIO_email_key" ON "USUARIO"("email");

-- CreateIndex
CREATE UNIQUE INDEX "MUSICA_PLAYLIST_playlist_id_usuario_id_ordem_na_playlist_key" ON "MUSICA_PLAYLIST"("playlist_id", "usuario_id", "ordem_na_playlist");

-- AddForeignKey
ALTER TABLE "PLAYLIST" ADD CONSTRAINT "PLAYLIST_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "USUARIO"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MUSICA" ADD CONSTRAINT "MUSICA_artista_id_fkey" FOREIGN KEY ("artista_id") REFERENCES "ARTISTA"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MUSICA_PLAYLIST" ADD CONSTRAINT "MUSICA_PLAYLIST_musica_id_fkey" FOREIGN KEY ("musica_id") REFERENCES "MUSICA"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MUSICA_PLAYLIST" ADD CONSTRAINT "MUSICA_PLAYLIST_playlist_id_usuario_id_fkey" FOREIGN KEY ("playlist_id", "usuario_id") REFERENCES "PLAYLIST"("playlist_id", "usuario_id") ON DELETE CASCADE ON UPDATE CASCADE;
