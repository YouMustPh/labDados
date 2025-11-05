import { Router } from "express";
import {
  criarMusica,
  listarMusicas,
  buscarMusicaPorId,
  atualizarMusica,
  deletarMusica,
} from "../controllers/musicaController";

const router = Router();
router.post("/", criarMusica);
router.get("/", listarMusicas);
router.get("/:id", buscarMusicaPorId);
router.put("/:id", atualizarMusica);
router.delete("/:id", deletarMusica);
export default router;
