import express from "express";
import artistaRoutes from "./routes/artistaRoutes";
import musicaRoutes from "./routes/musicaRoutes";
import playlistRoutes from "./routes/playlistRoutes";
import usuarioRoutes from "./routes/usuarioRoutes";
import queriesRouter from "./routes/queriesRoute";

const app = express();
app.use(express.json());

app.use("/usuarios", usuarioRoutes);
app.use("/artistas", artistaRoutes);
app.use("/musicas", musicaRoutes);
app.use("/playlists", playlistRoutes);
app.use("/queries", queriesRouter);

app.listen(3333, () => console.log(`Servidor rodando na porta ${3333}`));
