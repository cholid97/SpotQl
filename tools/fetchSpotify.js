const axios = require("axios");

exports.fetchData = async (config) => {
  try {
    const r = await axios.request(config);
    console.log(r.data);
    console.log(r);
    return r.data;
  } catch (e) {
    console.log("unable to fetch data", e);
    return;
  }
};
