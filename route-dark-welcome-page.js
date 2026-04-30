
router.get("/dark-welcome-page", function (req, res, next) {
  res.render("dark-welcome-page", {
    layout: "dark-welcome-page",
    title: "dark-welcome-page page",
    isProd: process.env.NODE_ENV === "production",
  });
});
