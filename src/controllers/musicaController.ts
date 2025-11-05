import { prisma } from "../prismaClient";
import { Request, Response } from "express";

export async function criarMusica(req: Request, res: Response) {
  const { titulo, duracao_segundos, artista_id } = req.body;

  const artista = await prisma.artista.findUnique({
    where: { id: artista_id },
  });
  if (!artista)
    return res.status(404).json({ error: "Artista não encontrado" });

  const musica = await prisma.musica.create({
    data: { titulo, duracao_segundos, artista_id },
  });
  res.status(201).json(musica);
}

export async function listarMusicas(_req: Request, res: Response) {
  const musicas = await prisma.musica.findMany({ include: { artista: true } });
  res.json(musicas);
}

export async function buscarMusicaPorId(req: Request, res: Response) {
  const { id } = req.params;
  const musica = await prisma.musica.findUnique({
    where: { id: Number(id) },
    include: { artista: true },
  });
  if (!musica) return res.status(404).json({ error: "Música não encontrada" });
  res.json(musica);
}

export async function atualizarMusica(req: Request, res: Response) {
  const { id } = req.params;
  const { titulo, duracao_segundos, artista_id } = req.body;

  const musica = await prisma.musica.findUnique({ where: { id: Number(id) } });
  if (!musica) return res.status(404).json({ error: "Música não encontrada" });

  const atualizado = await prisma.musica.update({
    where: { id: Number(id) },
    data: { titulo, duracao_segundos, artista_id },
  });
  res.json(atualizado);
}

export async function deletarMusica(req: Request, res: Response) {
  const { id } = req.params;

  const musica = await prisma.musica.findUnique({ where: { id: Number(id) } });
  if (!musica) return res.status(404).json({ error: "Música não encontrada" });

  await prisma.musica.delete({ where: { id: Number(id) } });
  res.json({ message: "Música deletada com sucesso" });
}
