import { Router } from "express";
import {
  criarPlaylist,
  listarPlaylistsDoUsuario,
  adicionarMusicaAPlaylist,
  removerMusicaDePlaylist,
} from "../controllers/playlistController";

const router = Router();
router.post("/", criarPlaylist);
router.get("/:usuario_id", listarPlaylistsDoUsuario);
router.post("/adicionar-musica", adicionarMusicaAPlaylist);
router.delete("/remover-musica", removerMusicaDePlaylist);
export default router;
