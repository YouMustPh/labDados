import { prisma } from "../prismaClient";
import { Request, Response } from "express";

// ========================================================================
// 2.1. Consultas Focadas em Relacionamentos (Navegação e Filtro)
// ========================================================================

// 1. Playlists de um Usuário Específico
export async function getPlaylistsByUser(req: Request, res: Response) {
  const { username } = req.params;
  try {
    const playlists = await prisma.playlist.findMany({
      where: {
        usuario: { username: username },
      },
      select: {
        nome: true,
        data_criacao: true,
      },
    });
    return res.json(playlists);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar playlists" });
  }
}

// 2. Músicas em Playlists de um Artista
export async function getMusicsByArtistInUserPlaylists(
  req: Request,
  res: Response
) {
  const { username, artistName } = req.query as {
    username: string;
    artistName: string;
  };

  try {
    const musics = await prisma.musica.findMany({
      where: {
        artista: {
          nome: artistName,
        },
        playlists: {
          some: {
            playlist: {
              usuario: {
                username: username,
              },
            },
          },
        },
      },
      // include: {
      //   artista: true, // Opcional: trazer dados do artista para confirmar
      // },
    });
    return res.json(musics);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar músicas" });
  }
}

// 3. Contagem de Músicas por Playlist (Ordenada por tamanho)
export async function getPlaylistSongCounts(req: Request, res: Response) {
  try {
    const playlists = await prisma.playlist.findMany({
      include: {
        _count: {
          select: { musicas: true },
        },
      },
      orderBy: {
        musicas: {
          _count: "desc",
        },
      },
    });

    // Formatando a saída para ficar limpa
    // const formatted = playlists.map((p) => ({
    //   playlist: p.nome,
    //   total_musicas: p._count.musicas,
    // }));

    return res.json(playlists);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao contar músicas" });
  }
}

// 4. Artistas Sem Músicas em Playlists
export async function getArtistsWithNoPlaylistedMusic(
  req: Request,
  res: Response
) {
  try {
    // "Encontre artistas onde NENHUMA música está em ALGUMA playlist"
    const artists = await prisma.artista.findMany({
      where: {
        musicas: {
          none: {
            playlists: {
              some: {}, // Verifica existência na tabela musica_playlist
            },
          },
        },
      },
    });
    return res.json(artists);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar artistas" });
  }
}

// ========================================================================
// 2.2. Consultas Focadas em Otimização e Detalhe
// ========================================================================

// 1. Detalhes Completos da Música com Artista (Eager Loading)
export async function getMusicDetails(req: Request, res: Response) {
  const { id } = req.params;
  try {
    const music = await prisma.musica.findUnique({
      // relationLoadStrategy: "query",
      where: { id: Number(id) },
      include: {
        artista: true,
      },
    });
    return res.json(music);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar música" });
  }
}

// 2. Tempo Total de Reprodução da Playlist
export async function getPlaylistTotalDuration(req: Request, res: Response) {
  try {
    /* Explicação da Query:
         1. JOIN playlist -> usuario: Para pegar o nome do dono.
         2. LEFT JOIN playlist -> musica_playlist: Usamos LEFT para incluir playlists vazias (duração 0).
            Detalhe: O JOIN usa E (AND) nas duas chaves (playlist_id e usuario_id).
         3. LEFT JOIN musica_playlist -> musica: Para pegar a duração.
         4. CAST: O PostgreSQL retorna SUM como BigInt, que o JSON.stringify do JS não suporta nativamente. 
            Convertendo para INTEGER para evitar erros de serialização na resposta.
      */

    const result = await prisma.$queryRaw`
        SELECT 
          p.nome AS playlist, 
          u.username AS dono,
          CAST(SUM(m.duracao_segundos) AS INTEGER) as tempo_total_segundos
        FROM playlist p
        JOIN usuario u ON p.usuario_id = u.id
        LEFT JOIN musica_playlist mp ON p.playlist_id = mp.playlist_id AND p.usuario_id = mp.usuario_id
        LEFT JOIN musica m ON mp.musica_id = m.id
        GROUP BY p.playlist_id, p.usuario_id, p.nome, u.username
        ORDER BY tempo_total_segundos DESC;
      `;

    return res.json(result);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Erro ao calcular duração via Raw Query" });
  }
}

// 3. Músicas Mais Curtas que a Média do Artista
export async function getMusicsShorterThanAverage(req: Request, res: Response) {
  try {
    /* Explicação da Query:
          1. JOIN musica -> artista: Para pegar o nome do artista.
          2. Subconsulta na cláusula WHERE: Compara a duração da música com a média das músicas do mesmo artista.
      */

    const result = await prisma.$queryRaw`
        SELECT m.*, a.nome as artista_nome
        FROM musica m
        JOIN artista a ON m.artista_id = a.id
        WHERE m.duracao_segundos < (
          SELECT AVG(m2.duracao_segundos)
          FROM musica m2
          WHERE m2.artista_id = m.artista_id
        )
      `;

    return res.json(result);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Erro ao buscar músicas mais curtas que a média" });
  }
}

// ========================================================================
// 2.3. Chaves e Junções Complexas
// ========================================================================

// 1. Busca em Tabela de Junção com Atributos Extras
export async function getPlaylistMusicsWithOrder(req: Request, res: Response) {
  const playlistName = "Rock do Pablo";
  try {
    const musics = await prisma.musica_playlist.findMany({
      where: {
        playlist: {
          nome: playlistName,
        },
      },
      select: {
        ordem_na_playlist: true,
        musica: {
          select: { titulo: true },
        },
      },
      orderBy: {
        ordem_na_playlist: "asc",
      },
    });
    return res.json(musics);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar músicas" });
  }
}

// 2. Busca por Chave Composta Invertida
export async function getOwnerByMusic(req: Request, res: Response) {
  const { musicTitle } = req.query as { musicTitle: string };
  try {
    // Encontrar username -> Playlist -> contendo Musica(titulo)
    const user = await prisma.usuario.findFirst({
      where: {
        playlists: {
          some: {
            musicas: {
              some: {
                musica: {
                  titulo: musicTitle,
                },
              },
            },
          },
        },
      },
      select: { username: true },
    });
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ error: "Erro na busca reversa" });
  }
}

// ========================================================================
// 2.4. Funções e Subconsultas
// ========================================================================

// 1. Rank de Popularidade do Artista
export async function getArtistPopularityRank(req: Request, res: Response) {
  try {
    // O Prisma não suporta nativamente a ordenação (orderBy)
    //  baseada em uma agregação de relacionamento aninhado profundo

    const rank = await prisma.$queryRaw`
          SELECT
            a.nome,
            CAST(COUNT(DISTINCT mp.playlist_id) as INTEGER) as total_playlists
          FROM artista a
          JOIN musica m ON m.artista_id = a.id
          JOIN musica_playlist mp ON mp.musica_id = m.id
          GROUP BY a.id, a.nome
          ORDER BY total_playlists DESC
        `;

    return res.json(rank);
  } catch (error) {
    return res.status(500).json({ error: "Erro no ranking" });
  }
}

// 2. Comparação com o Top 1
export async function getLedZeppelinLongerThanQueen(
  req: Request,
  res: Response
) {
  try {
    // O Prisma foi desenhado com a filosofia de que
    // "Dois selects simples e rápidos são muitas vezes melhores que um select complexo e lento".

    // Select 1: Achar a música mais longa do Queen
    const maxQueen = await prisma.musica.findFirst({
      where: { artista: { nome: "Queen" } },
      orderBy: { duracao_segundos: "desc" },
      select: { duracao_segundos: true },
    });

    if (!maxQueen)
      return res.status(404).json({ message: "Queen não encontrado" });

    // Select 2: Achar músicas do Led Zep maiores que esse valor
    const ledZepMusics = await prisma.musica.findMany({
      where: {
        artista: { nome: "Led Zeppelin" },
        duracao_segundos: { gt: maxQueen.duracao_segundos },
      },
    });

    // modelo raw query
    // const ledZepMusicsRaw = await prisma.$queryRaw`
    //   SELECT * FROM musica
    //   WHERE artista_id = (SELECT id FROM artista WHERE nome = 'Led Zeppelin')
    //   AND duracao_segundos > (
    //     SELECT MAX(duracao_segundos) FROM musica
    //     WHERE artista_id = (SELECT id FROM artista WHERE nome = 'Queen')
    //   )
    // `;

    return res.json(ledZepMusics);
  } catch (error) {
    return res.status(500).json({ error: "Erro na comparação complexa" });
  }
}

// ========================================================================
// 2.5. Teste de Transações e Concorrência
// ========================================================================

// 1. Transferência Transacional de Música
export async function transferMusic(req: Request, res: Response) {
  const { usuarioId, sourcePlaylistId, targetPlaylistId, musicaId, newOrder } =
    req.body;

  try {
    const result = await prisma.$transaction(async (tsc) => {
      // 1. Verificar se a música existe na playlist de origem
      // Detalhe: Usar a chave composta (musica_id, playlist_id, usuario_id)
      const sourceEntry = await tsc.musica_playlist.findUnique({
        where: {
          musica_id_playlist_id_usuario_id: {
            musica_id: musicaId,
            playlist_id: sourcePlaylistId,
            usuario_id: usuarioId,
          },
        },
      });

      if (!sourceEntry) {
        throw new Error(
          "Música não encontrada na playlist de origem ou acesso negado."
        );
      }

      // 2. Remover da Origem
      await tsc.musica_playlist.delete({
        where: {
          musica_id_playlist_id_usuario_id: {
            musica_id: musicaId,
            playlist_id: sourcePlaylistId,
            usuario_id: usuarioId,
          },
        },
      });

      // 3. Adicionar no Destino
      // garantir que a playlist destino existe e pertence ao usuário para evitar erro de FK
      const targetPlaylist = await tsc.playlist.findUnique({
        where: {
          playlist_id_usuario_id: {
            playlist_id: targetPlaylistId,
            usuario_id: usuarioId,
          },
        },
      });

      if (!targetPlaylist) throw new Error("Playlist de destino não existe.");

      const newEntry = await tsc.musica_playlist.create({
        data: {
          musica_id: musicaId,
          playlist_id: targetPlaylistId,
          usuario_id: usuarioId,
          ordem_na_playlist: newOrder,
        },
      });

      return newEntry;
    });

    return res.json({
      message: "Transferência realizada com sucesso",
      data: result,
    });
  } catch (error: any) {
    return res
      .status(400)
      .json({ error: error.message || "Erro na transação" });
  }
}
