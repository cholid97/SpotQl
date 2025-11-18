const qs = require("querystring");
const fetchToken = require("../tools/fetchToken");

exports.authorize = (req, res, next) => {
  var client_id = process.env.CLIENT_ID;
  var redirect_uri = "http://127.0.0.1:3000/login";
  var state = generateRandomString(16);
  var scope =
    "user-library-read user-library-modify user-read-private user-read-email playlist-modify-public playlist-modify-private user-top-read";

  res.redirect(
    "https://accounts.spotify.com/authorize?" +
      qs.stringify({
        response_type: "code",
        client_id: client_id,
        scope: scope,
        redirect_uri: redirect_uri,
        state: state,
      })
  );
};

exports.login = (req, res, next) => {
  const param = req.query;
  param.redirect_uri = "http://127.0.0.1:3000/login";
  if (param.error) {
    res.send("unable to to logged in access denied");
  }
  const requestBody = {
    code: param.code,
    redirect_uri: param.redirect_uri,
    grant_type: "authorization_code",
  };

  const data = fetchToken.generateAuthorization(requestBody);
  res.send("Logged In, Please return to app");
};

function generateRandomString(length) {
  var result = "";
  var characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
