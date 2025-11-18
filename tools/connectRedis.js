const Redis = require("ioredis");
try {
  const redis = new Redis(process.env.REDIS_URL);
  module.exports = redis;
} catch (e) {
  console.log("unable to log in");
}
