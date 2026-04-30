const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");

const app = express();

// Handlebars setup
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes go here
app.get("/", function (req, res) {
  res.render("home", {
    layout: "main",
    title: "Home",
  });
});
app.get("/dark-welcome-page", function (req, res) {
  res.render("dark-welcome-page", {
    layout: "dark-welcome-page",
    title: "Dark Welcome Page",
  });
});
// Start server
app.listen(3000, function () {
  console.log("Server running on http://localhost:3000");
});