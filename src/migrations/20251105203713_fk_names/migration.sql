-- AlterTable
CREATE SEQUENCE playlist_playlist_id_seq;
ALTER TABLE "playlist" ALTER COLUMN "playlist_id" SET DEFAULT nextval('playlist_playlist_id_seq');
ALTER SEQUENCE playlist_playlist_id_seq OWNED BY "playlist"."playlist_id";
