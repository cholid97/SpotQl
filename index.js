const bodyParser = require("body-parser");
const express = require("express");
const route = require("./routes/routes");
const { ruruHTML } = require("ruru/server");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(route);
app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.listen(process.env.PORT, () => {
  console.log("Server is up on port", process.env.PORT);
});
