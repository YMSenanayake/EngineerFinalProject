app.post("/upload", async (req, res) => {
  try {
    const data = new Data(req.body);
    await data.save();

    res.status(200).send("OK");   // 👈 THIS LINE IS CRITICAL
  } catch (err) {
    res.status(500).send("Error");
  }
});
