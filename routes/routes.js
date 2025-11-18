const express = require("express");
const artistSchema = require("../schema/artistSchema");
const albumSchema = require("../schema/albumsSchema");
const resolverArtist = require("../resolver/resolverArtist");
const resolverAlbums = require("../resolver/resolverAlbums");
const loginController = require("../controller/logingController");
const { createHandler } = require("graphql-http/lib/use/express");

const router = express.Router();
router.all(
  "/artist",
  createHandler({
    schema: artistSchema.artistSchema,
    rootValue: resolverArtist.artist,
  })
);

router.all(
  "/albums",
  createHandler({
    schema: albumSchema.albumsSchema,
    rootValue: resolverAlbums.albums,
  })
);

router.get("/authorize", loginController.authorize);
router.get("/login", loginController.login);

module.exports = router;
