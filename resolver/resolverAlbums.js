const checkValid = require("../middleware/isValid");
const fetchSpotify = require("../tools/fetchSpotify");
const { response } = require("../utils/response");
const qs = require("querystring");

exports.albums = {
  getAlbums: async ({ id, market }) => {
    const tokenAccess = await checkValid.checkToken();

    url = "https://api.spotify.com/v1/albums/" + id;
    url ? url + "?market=" + market : url;

    let config = {
      method: "get",
      url: url,
      headers: {
        "Content-Type": "application/json",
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
  saveAlbums: async ({ ids }) => {
    const tokenAccess = await checkValid.checkUserAuthorization();
    if (
      (tokenAccess.isLogIn !== undefined && tokenAccess.isLogIn === false) ||
      (tokenAccess.getToken !== undefined && tokenAccess.getToken === false)
    ) {
      return response({
        status: false,
        message: "please login first to do the access through link below",
        code: 100,
        data: "http://127.0.0.1:3000/authorize",
      });
    }

    url = "https://api.spotify.com/v1/me/albums";

    const data = { ids: ids };
    let config = {
      method: "put",
      url: url,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenAccess}`,
      },
      data: data,
      timeout: 5000,
    };

    const saveAlbums = await fetchSpotify.fetchData(config);
    if (saveAlbums.error) {
      return response({
        status: false,
        message: "Failed Save Album Data",
        code: 100,
      });
    }

    return response({
      status: true,
      message: "Success Save Album Data",
      data: "",
    });
  },
  getMineAlbums: async (params) => {
    const tokenAccess = await checkValid.checkUserAuthorization();
    if (
      (tokenAccess.isLogIn !== undefined && tokenAccess.isLogIn === false) ||
      (tokenAccess.getToken !== undefined && tokenAccess.getToken === false)
    ) {
      return response({
        status: false,
        message: "please login first to do the access through link below",
        code: 100,
        data: { remark: "http://127.0.0.1:3000/authorize" },
      });
    }

    const data = qs.stringify({ ...params });

    url = "https://api.spotify.com/v1/me/albums?" + data;

    let config = {
      method: "get",
      url: url,
      headers: {
        Authorization: `Bearer ${tokenAccess}`,
      },
      timeout: 5000,
    };

    const saveAlbums = await fetchSpotify.fetchData(config);
    if (!saveAlbums) {
      return response({
        status: false,
        message: "Failed Fetch Album Data",
        code: 100,
      });
    }

    return response({
      status: true,
      message: "Success Fetch Album Data",
      data: saveAlbums,
    });
  },
  getNewRelease: async (params) => {
    const tokenAccess = await checkValid.checkUserAuthorization();
    if (
      (tokenAccess.isLogIn !== undefined && tokenAccess.isLogIn === false) ||
      (tokenAccess.getToken !== undefined && tokenAccess.getToken === false)
    ) {
      return response({
        status: false,
        message: "please login first to do the access through link below",
        code: 100,
        data: { remark: "http://127.0.0.1:3000/authorize" },
      });
    }

    const data = qs.stringify({ ...params });

    url = "https://api.spotify.com/v1/browse/new-releases?" + data;

    let config = {
      method: "get",
      url: url,
      headers: {
        Authorization: `Bearer ${tokenAccess}`,
      },
      timeout: 5000,
    };

    const saveAlbums = await fetchSpotify.fetchData(config);
    if (!saveAlbums) {
      return response({
        status: false,
        message: "Failed Fetch Album Data",
        code: 100,
      });
    }
    console.log(saveAlbums.albums.items[0].artists);

    return response({
      status: true,
      message: "Success Fetch Album Data",
      data: saveAlbums.albums,
    });
  },
};
