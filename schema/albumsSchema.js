const { buildSchema } = require("graphql");

const Schema = buildSchema(`
    union responseResult = Remark | mineSavedAlbums
    union responseNewRelease = Remark | newReleaseAlbums

    type Remark {
    remark: String!
    }

    type Album {
    album_type: String!
    total_tracks: Int!
    href: String!
    id: String!
    name: String!
    type: String!
    artists: artistAlbums
    genres: [String]
    label: String
    popularity: Int
    }

    type artistAlbums{
    href: String
    id: String
    name: String
    type: String
    }

    type mineSavedAlbums{
    href: String!
    limit: Int!
    offset: Int!
    total: Int!
    items: [itemMineAlbum]
    }

    type newReleaseAlbums{
    href: String!
    limit: Int!
    offset: Int!
    total: Int!
    items: [itemNewReleaseAlbum]
    }

    type itemMineAlbum{
    added_at: String!
    album: Album
    }

    type itemNewReleaseAlbum{
    album_type: String!
    total_track: Int
    href: String!
    name: String!
    release_date_precision: String!
    artists: [artistAlbums]
    }

    type ResponseAlbum {
    status: Boolean!
    message: String!
    code: Int!
    data: Album
    }

    type ResponseSaveAlbum {
    status: Boolean!
    message: String!
    code: Int!
    data: String
    }

    type ResponseGetAlbum {
    status: Boolean!
    message: String!
    code: Int!
    data: responseResult
    }

    type ResponseGetNewRelease {
    status: Boolean!
    message: String!
    code: Int!
    data: responseNewRelease
    }

    type Query { 
    getAlbums(id: String!, market: String ): ResponseAlbum
    getMineAlbums(limit: Int!, offset: Int! ): ResponseGetAlbum
    getNewRelease(limit: Int!, offset: Int! ): ResponseGetNewRelease
    }

    type Mutation{
    saveAlbums(ids: [String]!): ResponseSaveAlbum
    }
    `);

Schema.getType("responseResult").resolveType = (value) => {
  if (value.remark) return "Remark";
  if (value.items) return "mineSavedAlbums";
  return null; // unknown → error
};

Schema.getType("responseNewRelease").resolveType = (value) => {
  if (value.remark) return "Remark";
  if (value.items) return "newReleaseAlbums";
  return null;
};

module.exports.albumsSchema = Schema;
