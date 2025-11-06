import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ARTISTAS
  await prisma.artista.createMany({
    data: [
      { nome: 'Queen', nacionalidade: 'Britânica' },
      { nome: 'Led Zeppelin', nacionalidade: 'Britânica' },
      { nome: 'AC/DC', nacionalidade: 'Australiana' },
      { nome: 'Banda X (Pop)', nacionalidade: 'Brasileira' },
    ],
  });

  // USUARIOS
  await prisma.usuario.createMany({
    data: [
      { username: 'Pablo', email: 'pablo@aluno.com' },
      { username: 'Josue', email: 'josue@aluno.com' },
      { username: 'Alexandre', email: 'alexandre@aluno.com' },
    ],
  });

  // MUSICAS
  await prisma.musica.createMany({
    data: [
      { titulo: 'Bohemian Rhapsody', duracao_segundos: 354, artista_id: 1 },
      { titulo: 'Stairway to Heaven', duracao_segundos: 482, artista_id: 2 },
      { titulo: 'Back In Black', duracao_segundos: 255, artista_id: 3 },
      { titulo: 'We Will Rock You', duracao_segundos: 160, artista_id: 1 },
      { titulo: 'Musica Pop Brasileira', duracao_segundos: 180, artista_id: 4 },
      { titulo: 'Thunderstruck', duracao_segundos: 292, artista_id: 3 },
    ],
  });

  // PLAYLISTS (usar create ao invés de createMany por causa da PK composta)
  await prisma.playlist.create({
    data: {
      playlist_id: 1,
      usuario_id: 1,
      nome: 'Rock do Pablo'
    }
  });

  await prisma.playlist.create({
    data: {
      playlist_id: 2,
      usuario_id: 2,
      nome: 'Baladas do Josue'
    }
  });

  await prisma.playlist.create({
    data: {
      playlist_id: 3,
      usuario_id: 1,
      nome: 'Heavy Riffs'
    }
  });

  // MUSICA_PLAYLIST
  await prisma.musica_playlist.createMany({
    data: [
      // Rock do Pablo (playlist_id=1, usuario_id=1)
      { musica_id: 1, playlist_id: 1, usuario_id: 1, ordem_na_playlist: 1 },
      { musica_id: 3, playlist_id: 1, usuario_id: 1, ordem_na_playlist: 2 },
      { musica_id: 4, playlist_id: 1, usuario_id: 1, ordem_na_playlist: 3 },

      // Baladas do Josue (2,2)
      { musica_id: 2, playlist_id: 2, usuario_id: 2, ordem_na_playlist: 1 },

      // Heavy Riffs (3,1)
      { musica_id: 3, playlist_id: 3, usuario_id: 1, ordem_na_playlist: 1 },
      { musica_id: 6, playlist_id: 3, usuario_id: 1, ordem_na_playlist: 2 },
    ],
  });

  console.log('Seed executado com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
