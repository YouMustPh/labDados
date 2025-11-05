import { prisma } from "../prismaClient";
import { Request, Response } from "express";

export async function criarUsuario(req: Request, res: Response) {
  const { username, email } = req.body;

  const existente = await prisma.usuario.findFirst({
    where: { OR: [{ username }, { email }] },
  });

  if (existente)
    return res
      .status(400)
      .json({ error: "Usuário já existe (username ou email duplicado)" });

  const usuario = await prisma.usuario.create({
    data: { username, email },
  });

  res.status(201).json(usuario);
}

export async function listarUsuarios(_req: Request, res: Response) {
  const usuarios = await prisma.usuario.findMany({
    include: { playlists: true },
  });
  res.json(usuarios);
}

export async function buscarUsuarioPorId(req: Request, res: Response) {
  const { id } = req.params;

  const usuario = await prisma.usuario.findUnique({
    where: { id: Number(id) },
    include: { playlists: true },
  });

  if (!usuario)
    return res.status(404).json({ error: "Usuário não encontrado" });

  res.json(usuario);
}

export async function atualizarUsuario(req: Request, res: Response) {
  const { id } = req.params;
  const { username, email } = req.body;

  const usuario = await prisma.usuario.findUnique({
    where: { id: Number(id) },
  });
  if (!usuario)
    return res.status(404).json({ error: "Usuário não encontrado" });

  const atualizado = await prisma.usuario.update({
    where: { id: Number(id) },
    data: { username, email },
  });

  res.json(atualizado);
}

export async function deletarUsuario(req: Request, res: Response) {
  const { id } = req.params;

  const usuario = await prisma.usuario.findUnique({
    where: { id: Number(id) },
  });
  if (!usuario)
    return res.status(404).json({ error: "Usuário não encontrado" });

  await prisma.usuario.delete({ where: { id: Number(id) } });
  res.json({ message: "Usuário deletado com sucesso" });
}
