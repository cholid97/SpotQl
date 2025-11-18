const fetchToken = require("../tools/fetchToken");
const Redis = require("ioredis");

exports.checkToken = async () => {
  const redis = new Redis();
  const id = process.env.CLIENT_ID;

  const v = await redis.get(id);

  if (!v) {
    const token_ = await fetchToken.generate();
    if (token_) {
      await redis.set(id, token_.access_token, "EX", 30);
    }

    const v = await redis.get(id);
    return v;
  }

  return v;
};

exports.checkUserAuthorization = async () => {
  const redis = new Redis();
  const id = process.env.CLIENT_ID;
  const idStateLogin = process.env.CLIENT_ID + "_isLogIn";
  const idRefresh = process.env.CLIENT_ID + "refresh_token";
  const params = {
    scope:
      "user-library-read user-library-modify user-read-private user-read-email playlist-modify-public playlist-modify-private user-top-read",
  };

  const codeV = await redis.get(id);
  const codeL = await redis.get(idStateLogin);
  const codeR = await redis.get(idRefresh);

  if (!codeL) {
    return { isLogIn: false };
  }

  if (!codeV) {
    const requestBody = {
      grant_type: "refresh_token",
      refresh_token: codeR,
    };

    const token_ = await fetchToken.generateAuthorization(requestBody);
    if (token_.access_token) {
      return token_.access_token;
    }

    return { getToken: false };
  }

  return codeV;
};
