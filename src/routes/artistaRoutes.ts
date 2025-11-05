import { Router } from "express";
import {
  criarArtista,
  listarArtistas,
  buscarArtistaPorId,
  atualizarArtista,
  deletarArtista,
} from "../controllers/artistaController";

const router = Router();
router.post("/", criarArtista);
router.get("/", listarArtistas);
router.get("/:id", buscarArtistaPorId);
router.put("/:id", atualizarArtista);
router.delete("/:id", deletarArtista);
export default router;
