import { prisma } from "../prismaClient";
import { Request, Response } from "express";

export async function criarPlaylist(req: Request, res: Response) {
  const { usuario_id, nome } = req.body;

  const usuario = await prisma.usuario.findUnique({
    where: { id: usuario_id },
  });
  if (!usuario)
    return res.status(404).json({ error: "Usuário não encontrado" });

  const ultima = await prisma.playlist.findFirst({
    orderBy: { playlist_id: "desc" },
  });
  const novoId = (ultima?.playlist_id ?? 0) + 1;

  const playlist = await prisma.playlist.create({
    data: { playlist_id: novoId, usuario_id, nome },
  });
  res.status(201).json(playlist);
}

export async function listarPlaylists(_req: Request, res: Response) {
  const playlists = await prisma.usuario.findMany({
    include: {
      playlists: {
        include: {
          musicas: true,
        },
      },
    },
  });
  res.json(playlists);
}

export async function adicionarMusicaAPlaylist(req: Request, res: Response) {
  const { musica_id, playlist_id, usuario_id, ordem_na_playlist } = req.body;

  const musica = await prisma.musica.findUnique({
    where: { id: musica_id },
  });
  if (!musica) return res.status(404).json({ error: "Música não encontrada" });

  const playlist = await prisma.usuario.findUnique({
    where: { id: usuario_id },
  });
  if (!playlist)
    return res.status(404).json({ error: "Playlist não encontrada" });

  const existe = await prisma.musica_playlist.findUnique({
    where: {
      musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id },
    },
  });
  if (existe)
    return res.status(400).json({ error: "Música já está na playlist" });

  const relacao = await prisma.musica_playlist.create({
    data: { musica_id, playlist_id, usuario_id, ordem_na_playlist },
  });
  res.status(201).json(relacao);
}

export async function removerMusicaDePlaylist(req: Request, res: Response) {
  const { musica_id, playlist_id, usuario_id } = req.body;

  const relacao = await prisma.musica_playlist.findUnique({
    where: {
      musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id },
    },
  });
  if (!relacao)
    return res.status(404).json({ error: "Música não está na playlist" });

  await prisma.musica_playlist.delete({
    where: {
      musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id },
    },
  });
  res.json({ message: "Música removida da playlist" });
}
