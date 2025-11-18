const checkValid = require("../middleware/isValid");
const fetchSpotify = require("../tools/fetchSpotify");
const { response } = require("../utils/response");
const qs = require("querystring");

exports.artist = {
  getArtist: async ({ artistID }) => {
    const tokenAccess = await checkValid.checkToken();

    let config = {
      method: "get",
      url: "https://api.spotify.com/v1/artists/" + artistID,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenAccess}`,
      },
      timeout: 5000,
    };

    const getArtist = await fetchSpotify.fetchData(config);
    if (!getArtist) {
      return response({
        status: false,
        message: "Failed Fetch Data",
        code: 100,
      });
    }

    return response({
      status: true,
      message: "Success Fetch Data",
      data: getArtist,
    });
  },
  getArtists: async ({ listArtistID }) => {
    const tokenAccess = await checkValid.checkToken();

    let config = {
      method: "get",
      url: "https://api.spotify.com/v1/artists",
      params: { ids: listArtistID },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenAccess}`,
      },
      timeout: 5000,
    };

    const getArtists = await fetchSpotify.fetchData(config);
    if (!getArtists) {
      return response({
        status: false,
        message: "Failed Fetch Data",
        code: 100,
      });
    }

    return response({
      status: true,
      message: "Success Fetch Data",
      data: getArtists.artists,
    });
  },
  getArtistAlbums: async (queryParams) => {
    const tokenAccess = await checkValid.checkToken();

    let config = {
      method: "get",
      url: `https://api.spotify.com/v1/artists/${queryParams.id}/albums`,
      headers: {
        Authorization: `Bearer ${tokenAccess}`,
      },
      timeout: 5000,
    };

    const getAlbums = await fetchSpotify.fetchData(config);
    if (!getAlbums) {
      return response({
        status: false,
        message: "Failed Fetch Data",
        code: 100,
      });
    }

    return response({
      status: true,
      message: "Success Fetch Data",
      data: getAlbums,
    });
  },
};
