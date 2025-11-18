const { buildSchema } = require("graphql");

exports.artistSchema = buildSchema(`
    type Artist {
    name: String!
    id: ID!
    popularity: Int
    genres: [String]
    type: String
    uri: String
    href: String
    }

    type artistAlbums{
    href: String!
    limit: Int!
    next: String!
    offset: Int!
    previous: String
    total: Int!
    items: [Items]!
    }

    type Items{
    album_type: String!
    total_tracks: Int!
    href: String!
    id: String!
    name: String!
    restrictions: Restriction
    artists: [ArtistAlbums]!
    release_date: String!
    }

    type Restriction{
    type: String!
    uri: String!
    }

    type ArtistAlbums{
    href: String
    id: String
    name: String
    type: String
    uri: String
    album_group: String
    }

    type ResponseArtist {
    status: Boolean!
    message: String!
    code: Int!
    data: Artist
    }

    type ResponseArtists {
    status: Boolean!
    message: String!
    code: Int!
    data: [Artist]
    }

    type ResponseArtistAlbums {
    status: Boolean!
    message: String!
    code: Int!
    data: artistAlbums
    }

    type Query { 
    getArtist(artistID: String! ): ResponseArtist
    getArtists(listArtistID : String!): ResponseArtists
    getArtistAlbums(id : String!, include_groups: String, market: String, limit: Int, offset: Int): ResponseArtistAlbums
    }
    `);
