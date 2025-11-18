const axios = require("axios");
const qs = require("querystring");
const Redis = require("ioredis");

exports.generate = async () => {
  const data = qs.stringify({
    grant_type: "client_credentials",
    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET,
  });

  const config = {
    method: "post",
    url: "https://accounts.spotify.com/api/token",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    data: data,
    timeout: 5000,
  };

  try {
    const r = await axios.request(config);
    console.log(r);
    return r.data;
  } catch (e) {
    console.log("unable to fetch / set access_token", e);
    return "";
  }
};

exports.generateAuthorization = async (params) => {
  const redis = new Redis();
  const data = qs.stringify({
    ...params,
  });

  const config = {
    method: "post",
    url: "https://accounts.spotify.com/api/token",
    data: data,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        new Buffer.from(
          process.env.CLIENT_ID + ":" + process.env.CLIENT_SECRET
        ).toString("base64"),
    },
    timeout: 5000,
  };

  try {
    const r = await axios.request(config);
    await redis.set(process.env.CLIENT_ID, r.data.access_token, "EX", 3600);
    await redis.set(process.env.CLIENT_ID + "_isLogIn", true);
    await redis.set(
      process.env.CLIENT_ID + "refresh_token",
      r.data.refresh_token,
      "EX",
      3600
    );

    console.log(r.data);
    return r.data;
  } catch (e) {
    console.log("unable to fetch / set access_token", e);
    return "";
  }
};
