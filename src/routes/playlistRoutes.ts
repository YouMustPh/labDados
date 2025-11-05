import { Router } from "express";
import {
  criarPlaylist,
  listarPlaylists,
  adicionarMusicaAPlaylist,
  removerMusicaDePlaylist,
} from "../controllers/playlistController";

const router = Router();
router.post("/", criarPlaylist);
router.get("/", listarPlaylists);
router.post("/adicionar-musica", adicionarMusicaAPlaylist);
router.delete("/remover-musica", removerMusicaDePlaylist);
export default router;
