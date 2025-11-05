import { prisma } from "../prismaClient";
import { Request, Response } from "express";

export async function criarArtista(req: Request, res: Response) {
  const { nome, nacionalidade } = req.body;

  const existente = await prisma.artista.findUnique({ where: { nome } });
  if (existente) return res.status(400).json({ error: "Artista já existe" });

  const artista = await prisma.artista.create({
    data: { nome, nacionalidade },
  });
  res.status(201).json(artista);
}

export async function listarArtistas(_req: Request, res: Response) {
  const artistas = await prisma.artista.findMany({
    include: { musicas: true },
  });
  res.json(artistas);
}

export async function buscarArtistaPorId(req: Request, res: Response) {
  const { id } = req.params;
  const artista = await prisma.artista.findUnique({
    where: { id: Number(id) },
    include: { musicas: true },
  });
  if (!artista)
    return res.status(404).json({ error: "Artista não encontrado" });
  res.json(artista);
}

export async function atualizarArtista(req: Request, res: Response) {
  const { id } = req.params;
  const { nome, nacionalidade } = req.body;

  const artista = await prisma.artista.findUnique({
    where: { id: Number(id) },
  });
  if (!artista)
    return res.status(404).json({ error: "Artista não encontrado" });

  const atualizado = await prisma.artista.update({
    where: { id: Number(id) },
    data: { nome, nacionalidade },
  });
  res.json(atualizado);
}

export async function deletarArtista(req: Request, res: Response) {
  const { id } = req.params;

  const artista = await prisma.artista.findUnique({
    where: { id: Number(id) },
  });
  if (!artista)
    return res.status(404).json({ error: "Artista não encontrado" });

  await prisma.artista.delete({ where: { id: Number(id) } });
  res.json({ message: "Artista deletado com sucesso" });
}
