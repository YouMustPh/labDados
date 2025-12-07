import { Router } from "express";
import {
  getArtistPopularityRank,
  getArtistsWithNoPlaylistedMusic,
  getLedZeppelinLongerThanQueen,
  getMusicDetails,
  getMusicsByArtistInUserPlaylists,
  getMusicsShorterThanAverage,
  getOwnerByMusic,
  getPlaylistMusicsWithOrder,
  getPlaylistsByUser,
  getPlaylistSongCounts,
  getPlaylistTotalDuration,
  transferMusic,
} from "../controllers/queriesController";

const queriesRouter = Router();

// 2.1 Relacionamentos
queriesRouter.get("/playlists/user/:username", getPlaylistsByUser);
queriesRouter.get("/musics/filter", getMusicsByArtistInUserPlaylists); // ?username=X&artistName=Y
queriesRouter.get("/playlists/counts", getPlaylistSongCounts);
queriesRouter.get("/artists/no-playlist", getArtistsWithNoPlaylistedMusic);

// 2.2 Otimização
queriesRouter.get("/musics/:id/details", getMusicDetails);
queriesRouter.get("/playlists/durations", getPlaylistTotalDuration);
queriesRouter.get("/musics/shorter-than-avg", getMusicsShorterThanAverage);

// 2.3 Chaves Complexas
queriesRouter.get("/playlists/rock-pablo/musics", getPlaylistMusicsWithOrder);
queriesRouter.get("/users/owner-by-music", getOwnerByMusic); // ?musicTitle=X

// 2.4 Funções e Subconsultas
queriesRouter.get("/artists/popularity", getArtistPopularityRank);
queriesRouter.get("/musics/challenge-led-queen", getLedZeppelinLongerThanQueen);

// 2.5 Transações
queriesRouter.post("/musics/transfer", transferMusic);

export default queriesRouter;
